#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::io::{Read, Write};
use std::net::{SocketAddr, TcpStream};
use std::path::PathBuf;
use std::process::{Child, Command, Stdio};
use std::sync::Mutex;
use std::time::Duration;
use tauri::menu::{Menu, MenuItem};
use tauri::tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent};
use tauri::{AppHandle, Manager, RunEvent, State, WebviewUrl, WindowEvent};

const CONSOLE_URL: &str = "http://127.0.0.1:18789/reins";
const PROXY_URL: &str = "http://127.0.0.1:18789/";

struct BackendState {
    child: Mutex<Option<Child>>,
}

fn probe_reins_ready() -> bool {
    let addr: SocketAddr = ([127, 0, 0, 1], 18789).into();
    let Ok(mut stream) = TcpStream::connect_timeout(&addr, Duration::from_millis(350)) else {
        return false;
    };
    let _ = stream.set_read_timeout(Some(Duration::from_millis(450)));
    let _ = stream.set_write_timeout(Some(Duration::from_millis(450)));
    let req = b"GET /api/reins/status HTTP/1.1\r\nHost: 127.0.0.1:18789\r\nConnection: close\r\n\r\n";
    if stream.write_all(req).is_err() {
        return false;
    }
    let mut buf = [0u8; 256];
    let Ok(n) = stream.read(&mut buf) else {
        return false;
    };
    let head = String::from_utf8_lossy(&buf[..n]);
    head.starts_with("HTTP/1.1 200") || head.starts_with("HTTP/1.0 200")
}

fn post_loopback(path: &str) -> bool {
    let addr: SocketAddr = ([127, 0, 0, 1], 18789).into();
    let Ok(mut stream) = TcpStream::connect_timeout(&addr, Duration::from_millis(450)) else {
        return false;
    };
    let _ = stream.set_read_timeout(Some(Duration::from_millis(700)));
    let req = format!(
        "POST {} HTTP/1.1\r\nHost: 127.0.0.1:18789\r\nContent-Type: application/json\r\nContent-Length: 2\r\nConnection: close\r\n\r\n{{}}",
        path
    );
    if stream.write_all(req.as_bytes()).is_err() {
        return false;
    }
    let mut buf = [0u8; 256];
    let Ok(n) = stream.read(&mut buf) else {
        return false;
    };
    let head = String::from_utf8_lossy(&buf[..n]);
    head.contains("200 OK")
}

fn open_system_browser(url: &str) {
    #[cfg(target_os = "macos")]
    {
        let _ = Command::new("open").arg(url).spawn();
    }
    #[cfg(target_os = "linux")]
    {
        let _ = Command::new("xdg-open").arg(url).spawn();
    }
    #[cfg(target_os = "windows")]
    {
        use std::os::windows::process::CommandExt;
        const CREATE_NO_WINDOW: u32 = 0x0800_0000;
        let _ = Command::new("cmd")
            .args(["/c", "start", "", url])
            .creation_flags(CREATE_NO_WINDOW)
            .spawn();
    }
}

fn stop_owned_backend(state: &BackendState) {
    if let Ok(mut guard) = state.child.lock() {
        if let Some(mut child) = guard.take() {
            let _ = child.kill();
            let _ = child.wait();
        }
    }
}

fn resolve_runtime_and_cli(app: &AppHandle) -> Result<(PathBuf, PathBuf), String> {
    let res_dir = app
        .path()
        .resource_dir()
        .map_err(|e| format!("Failed to resolve resource_dir: {e}"))?;

    #[cfg(target_os = "windows")]
    let node_rel = PathBuf::from("runtime").join("node.exe");
    #[cfg(not(target_os = "windows"))]
    let node_rel = PathBuf::from("runtime").join("node");

    let node_bin = res_dir.join(node_rel);
    let cli_entry = res_dir.join("reins").join("dist").join("cli.mjs");

    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        if let Ok(meta) = std::fs::metadata(&node_bin) {
            let mut perms = meta.permissions();
            if perms.mode() & 0o111 == 0 {
                perms.set_mode(0o755);
                let _ = std::fs::set_permissions(&node_bin, perms);
            }
        }
    }

    if !node_bin.exists() {
        return Err(format!("Bundled Node runtime missing at {}", node_bin.display()));
    }
    if !cli_entry.exists() {
        return Err(format!("Bundled CLI entry missing at {}", cli_entry.display()));
    }
    Ok((node_bin, cli_entry))
}

fn ensure_backend_running(app: &AppHandle, state: &BackendState) {
    if probe_reins_ready() {
        return;
    }

    if let Ok(mut guard) = state.child.lock() {
        if let Some(child) = guard.as_mut() {
            if matches!(child.try_wait(), Ok(None)) {
                return;
            }
            *guard = None;
        }
    }

    let Ok((node_bin, cli_entry)) = resolve_runtime_and_cli(app) else {
        return;
    };

    let mut cmd = Command::new(&node_bin);
    cmd.arg("--no-warnings")
        .arg(&cli_entry)
        .args(["start", "--no-open", "--port", "18789", "--host", "127.0.0.1"])
        .stdin(Stdio::null())
        .stdout(Stdio::null())
        .stderr(Stdio::null());

    #[cfg(target_os = "windows")]
    {
        use std::os::windows::process::CommandExt;
        const CREATE_NO_WINDOW: u32 = 0x0800_0000;
        cmd.creation_flags(CREATE_NO_WINDOW);
    }

    if let Ok(child) = cmd.spawn() {
        if let Ok(mut guard) = state.child.lock() {
            *guard = Some(child);
        }
    }
}

fn navigate_main_when_ready(handle: AppHandle) {
    if probe_reins_ready() {
        if let (Some(win), Ok(target)) = (
            handle.get_webview_window("main"),
            CONSOLE_URL.parse::<tauri::Url>(),
        ) {
            let _ = win.navigate(target);
            return;
        }
    }
    std::thread::spawn(move || {
        for step in 0..80 {
            std::thread::sleep(Duration::from_millis(150));
            if probe_reins_ready() {
                if let (Some(win), Ok(target)) = (
                    handle.get_webview_window("main"),
                    CONSOLE_URL.parse::<tauri::Url>(),
                ) {
                    let _ = win.navigate(target);
                }
                return;
            }
            if step % 10 == 9 {
                let state: State<'_, BackendState> = handle.state();
                ensure_backend_running(&handle, &state);
            }
        }
    });
}

fn show_console_window(app: &AppHandle) {
    if let Some(win) = app.get_webview_window("main") {
        if let Ok(url) = win.url() {
            if url.as_str() != CONSOLE_URL && probe_reins_ready() {
                if let Ok(target) = CONSOLE_URL.parse::<tauri::Url>() {
                    let _ = win.navigate(target);
                }
            }
        }
        let _ = win.unminimize();
        let _ = win.show();
        let _ = win.set_focus();
    } else if let Ok(target) = CONSOLE_URL.parse::<tauri::Url>() {
        let builder = tauri::WebviewWindowBuilder::new(app, "main", WebviewUrl::External(target))
            .title("T3 Reins")
            .inner_size(1180.0, 780.0)
            .min_inner_size(900.0, 620.0)
            .center();
        #[cfg(target_os = "macos")]
        let builder = builder
            .title_bar_style(tauri::TitleBarStyle::Overlay)
            .hidden_title(true);
        let _ = builder.build();
    }
}

fn main() {
    let app = tauri::Builder::default()
        .manage(BackendState {
            child: Mutex::new(None),
        })
        .setup(|app| {
            let handle = app.handle().clone();
            let state: State<'_, BackendState> = app.state();
            ensure_backend_running(&handle, &state);
            navigate_main_when_ready(handle.clone());

            let open_console = MenuItem::with_id(
                app,
                "open_console",
                "Open T3 Reins Console / 打开控制台",
                true,
                None::<&str>,
            )?;
            let open_t3 = MenuItem::with_id(
                app,
                "open_t3",
                "Open T3 Code in Browser / 打开 T3 Code",
                true,
                None::<&str>,
            )?;
            let restart_gateway = MenuItem::with_id(
                app,
                "restart_gateway",
                "Restart Gateway / 重启网关",
                true,
                None::<&str>,
            )?;
            let quit_item =
                MenuItem::with_id(app, "quit", "Quit T3 Reins / 退出", true, None::<&str>)?;

            let menu = Menu::with_items(app, &[&open_console, &open_t3, &restart_gateway, &quit_item])?;
            let tray_icon = tauri::include_image!("icons/tray-icon.png");

            let tray_builder = TrayIconBuilder::with_id("main-tray")
                .menu(&menu)
                .show_menu_on_left_click(false)
                .tooltip("T3 Reins · SuperAgent Control Plane");
            #[cfg(target_os = "macos")]
            let tray_builder = tray_builder.icon_templated(tray_icon);
            #[cfg(not(target_os = "macos"))]
            let tray_builder = tray_builder.icon(tray_icon);
            let _tray = tray_builder
                .on_menu_event(|app, event| match event.id.as_ref() {
                    "open_console" => show_console_window(app),
                    "open_t3" => open_system_browser(PROXY_URL),
                    "restart_gateway" => {
                        let state: State<'_, BackendState> = app.state();
                        let had_owned = state
                            .child
                            .lock()
                            .map(|g| g.is_some())
                            .unwrap_or(false);
                        if had_owned {
                            stop_owned_backend(&state);
                            ensure_backend_running(app, &state);
                        } else if !post_loopback("/api/reins/service/restart") {
                            ensure_backend_running(app, &state);
                        }
                    }
                    "quit" => {
                        let state: State<'_, BackendState> = app.state();
                        stop_owned_backend(&state);
                        app.exit(0);
                    }
                    _ => {}
                })
                .on_tray_icon_event(|tray, event| {
                    if let TrayIconEvent::Click {
                        button: MouseButton::Left,
                        button_state: MouseButtonState::Up,
                        ..
                    } = event
                    {
                        show_console_window(tray.app_handle());
                    }
                })
                .build(app)?;

            Ok(())
        })
        .on_window_event(|window, event| {
            if window.label() == "main" {
                if let WindowEvent::CloseRequested { api, .. } = event {
                    let _ = window.hide();
                    api.prevent_close();
                }
            }
        })
        .build(tauri::generate_context!())
        .expect("Failed to build T3 Reins desktop application");

    app.run(|app_handle, event| match event {
        #[cfg(target_os = "macos")]
        RunEvent::Reopen { .. } => {
            show_console_window(app_handle);
        }
        RunEvent::Exit => {
            let state: State<'_, BackendState> = app_handle.state();
            stop_owned_backend(&state);
        }
        _ => {}
    });
}
