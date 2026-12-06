import { createRequire as __reinsCreateRequire } from "node:module"; const require = __reinsCreateRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/constants.js
var require_constants = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/constants.js"(exports, module) {
    "use strict";
    var BINARY_TYPES = ["nodebuffer", "arraybuffer", "fragments"];
    var hasBlob = typeof Blob !== "undefined";
    if (hasBlob) BINARY_TYPES.push("blob");
    module.exports = {
      BINARY_TYPES,
      CLOSE_TIMEOUT: 3e4,
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      hasBlob,
      kForOnEventAttribute: Symbol("kIsForOnEventAttribute"),
      kListener: Symbol("kListener"),
      kStatusCode: Symbol("status-code"),
      kWebSocket: Symbol("websocket"),
      NOOP: () => {
      }
    };
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/buffer-util.js
var require_buffer_util = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/buffer-util.js"(exports, module) {
    "use strict";
    var { websocketMask, websocketUnmask } = __require("http");
    var {
      types: { isAnyArrayBuffer }
    } = __require("util");
    var { EMPTY_BUFFER } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    function concat(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) return list[0];
      const target = Buffer.allocUnsafe(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function _mask(source, mask, output, offset, length) {
      for (let i = 0; i < length; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    }
    function _unmask(buffer, mask) {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] ^= mask[i & 3];
      }
    }
    function toArrayBuffer(buf) {
      if (buf.length === buf.buffer.byteLength) {
        return buf.buffer;
      }
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
    }
    function toBuffer(data) {
      toBuffer.readOnly = true;
      if (Buffer.isBuffer(data)) return data;
      let buf;
      if (isAnyArrayBuffer(data)) {
        buf = new FastBuffer(data);
      } else if (ArrayBuffer.isView(data)) {
        buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
      } else {
        buf = Buffer.from(data);
        toBuffer.readOnly = false;
      }
      return buf;
    }
    module.exports = {
      concat,
      mask: _mask,
      toArrayBuffer,
      toBuffer,
      unmask: _unmask
    };
    if (websocketMask) {
      module.exports.mask = function(source, mask, output, offset, length) {
        if (length < 24) _mask(source, mask, output, offset, length);
        else websocketMask(source, mask, output, offset, length);
      };
      module.exports.unmask = function(buffer, mask) {
        if (buffer.length < 24) _unmask(buffer, mask);
        else websocketUnmask(buffer, mask);
      };
    } else if (!process.env.WS_NO_BUFFER_UTIL) {
      try {
        const bufferUtil = __require("bufferutil");
        module.exports.mask = function(source, mask, output, offset, length) {
          if (length < 48) _mask(source, mask, output, offset, length);
          else bufferUtil.mask(source, mask, output, offset, length);
        };
        module.exports.unmask = function(buffer, mask) {
          if (buffer.length < 32) _unmask(buffer, mask);
          else bufferUtil.unmask(buffer, mask);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/limiter.js
var require_limiter = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/limiter.js"(exports, module) {
    "use strict";
    var kDone = Symbol("kDone");
    var kRun = Symbol("kRun");
    var Limiter = class {
      /**
       * Creates a new `Limiter`.
       *
       * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
       *     to run concurrently
       */
      constructor(concurrency) {
        this[kDone] = () => {
          this.pending--;
          this[kRun]();
        };
        this.concurrency = concurrency || Infinity;
        this.jobs = [];
        this.pending = 0;
      }
      /**
       * Adds a job to the queue.
       *
       * @param {Function} job The job to run
       * @public
       */
      add(job) {
        this.jobs.push(job);
        this[kRun]();
      }
      /**
       * Removes a job from the queue and runs it if possible.
       *
       * @private
       */
      [kRun]() {
        if (this.pending === this.concurrency) return;
        if (this.jobs.length) {
          const job = this.jobs.shift();
          this.pending++;
          job(this[kDone]);
        }
      }
    };
    module.exports = Limiter;
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/permessage-deflate.js"(exports, module) {
    "use strict";
    var zlib = __require("zlib");
    var bufferUtil = require_buffer_util();
    var Limiter = require_limiter();
    var { kStatusCode } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    var TRAILER = Buffer.from([0, 0, 255, 255]);
    var kPerMessageDeflate = Symbol("permessage-deflate");
    var kTotalLength = Symbol("total-length");
    var kCallback = Symbol("callback");
    var kBuffers = Symbol("buffers");
    var kError = Symbol("error");
    var windowBitsRegex = /^(?:[89]|1[0-5])$/;
    var zlibLimiter;
    var PerMessageDeflate2 = class {
      /**
       * Creates a PerMessageDeflate instance.
       *
       * @param {Object} [options] Configuration options
       * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
       *     for, or request, a custom client window size
       * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
       *     acknowledge disabling of client context takeover
       * @param {Number} [options.concurrencyLimit=10] The number of concurrent
       *     calls to zlib
       * @param {Boolean} [options.isServer=false] Create the instance in either
       *     server or client mode
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
       *     use of a custom server window size
       * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
       *     disabling of server context takeover
       * @param {Number} [options.threshold=1024] Size (in bytes) below which
       *     messages should not be compressed if context takeover is disabled
       * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
       *     deflate
       * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
       *     inflate
       */
      constructor(options) {
        this._options = options || {};
        this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
        this._maxPayload = this._options.maxPayload | 0;
        this._isServer = !!this._options.isServer;
        this._deflate = null;
        this._inflate = null;
        this.params = null;
        if (!zlibLimiter) {
          const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          zlibLimiter = new Limiter(concurrency);
        }
      }
      /**
       * @type {String}
       */
      static get extensionName() {
        return "permessage-deflate";
      }
      /**
       * Create an extension negotiation offer.
       *
       * @return {Object} Extension parameters
       * @public
       */
      offer() {
        const params = {};
        if (this._options.serverNoContextTakeover) {
          params.server_no_context_takeover = true;
        }
        if (this._options.clientNoContextTakeover) {
          params.client_no_context_takeover = true;
        }
        if (this._options.serverMaxWindowBits) {
          params.server_max_window_bits = this._options.serverMaxWindowBits;
        }
        if (this._options.clientMaxWindowBits) {
          params.client_max_window_bits = this._options.clientMaxWindowBits;
        } else if (this._options.clientMaxWindowBits == null) {
          params.client_max_window_bits = true;
        }
        return params;
      }
      /**
       * Accept an extension negotiation offer/response.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Object} Accepted configuration
       * @public
       */
      accept(configurations) {
        configurations = this.normalizeParams(configurations);
        this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
        return this.params;
      }
      /**
       * Releases all resources used by the extension.
       *
       * @public
       */
      cleanup() {
        if (this._inflate) {
          this._inflate.close();
          this._inflate = null;
        }
        if (this._deflate) {
          const callback = this._deflate[kCallback];
          this._deflate.close();
          this._deflate = null;
          if (callback) {
            callback(
              new Error(
                "The deflate stream was closed while data was being processed"
              )
            );
          }
        }
      }
      /**
       *  Accept an extension negotiation offer.
       *
       * @param {Array} offers The extension negotiation offers
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsServer(offers) {
        const opts = this._options;
        const accepted = offers.find((params) => {
          if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && (typeof params.client_max_window_bits === "number" ? opts.clientMaxWindowBits > params.client_max_window_bits : !params.client_max_window_bits)) {
            return false;
          }
          return true;
        });
        if (!accepted) {
          throw new Error("None of the extension offers can be accepted");
        }
        if (opts.serverNoContextTakeover) {
          accepted.server_no_context_takeover = true;
        }
        if (opts.clientNoContextTakeover) {
          accepted.client_no_context_takeover = true;
        }
        if (typeof opts.serverMaxWindowBits === "number") {
          accepted.server_max_window_bits = opts.serverMaxWindowBits;
        }
        if (typeof opts.clientMaxWindowBits === "number") {
          accepted.client_max_window_bits = opts.clientMaxWindowBits;
        } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
          delete accepted.client_max_window_bits;
        }
        return accepted;
      }
      /**
       * Accept the extension negotiation response.
       *
       * @param {Array} response The extension negotiation response
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsClient(response) {
        const params = response[0];
        if (this._options.clientNoContextTakeover === false && params.client_no_context_takeover) {
          throw new Error('Unexpected parameter "client_no_context_takeover"');
        }
        if (!params.client_max_window_bits) {
          if (typeof this._options.clientMaxWindowBits === "number") {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          }
        } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
          throw new Error(
            'Unexpected or invalid parameter "client_max_window_bits"'
          );
        }
        return params;
      }
      /**
       * Normalize parameters.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Array} The offers/response with normalized parameters
       * @private
       */
      normalizeParams(configurations) {
        configurations.forEach((params) => {
          Object.keys(params).forEach((key) => {
            let value = params[key];
            if (value.length > 1) {
              throw new Error(`Parameter "${key}" must have only a single value`);
            }
            value = value[0];
            if (key === "client_max_window_bits") {
              if (value !== true) {
                if (!windowBitsRegex.test(value)) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
                value = +value;
              } else if (!this._isServer) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else if (key === "server_max_window_bits") {
              if (!windowBitsRegex.test(value)) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
              value = +value;
            } else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
              if (value !== true) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else {
              throw new Error(`Unknown parameter "${key}"`);
            }
            params[key] = value;
          });
        });
        return configurations;
      }
      /**
       * Decompress data. Concurrency limited.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      decompress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._decompress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Compress data. Concurrency limited.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      compress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._compress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Decompress data.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _decompress(data, fin, callback) {
        const endpoint = this._isServer ? "client" : "server";
        if (!this._inflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._inflate = zlib.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits
          });
          this._inflate[kPerMessageDeflate] = this;
          this._inflate[kTotalLength] = 0;
          this._inflate[kBuffers] = [];
          this._inflate.on("error", inflateOnError);
          this._inflate.on("data", inflateOnData);
        }
        this._inflate[kCallback] = callback;
        this._inflate.write(data);
        if (fin) this._inflate.write(TRAILER);
        this._inflate.flush(() => {
          const err = this._inflate[kError];
          if (err) {
            this._inflate.close();
            this._inflate = null;
            callback(err);
            return;
          }
          const data2 = bufferUtil.concat(
            this._inflate[kBuffers],
            this._inflate[kTotalLength]
          );
          if (this._inflate._readableState.endEmitted) {
            this._inflate.close();
            this._inflate = null;
          } else {
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._inflate.reset();
            }
          }
          callback(null, data2);
        });
      }
      /**
       * Compress data.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _compress(data, fin, callback) {
        const endpoint = this._isServer ? "server" : "client";
        if (!this._deflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._deflate = zlib.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits
          });
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          this._deflate.on("data", deflateOnData);
        }
        this._deflate[kCallback] = callback;
        this._deflate.write(data);
        this._deflate.flush(zlib.Z_SYNC_FLUSH, () => {
          if (!this._deflate) {
            return;
          }
          let data2 = bufferUtil.concat(
            this._deflate[kBuffers],
            this._deflate[kTotalLength]
          );
          if (fin) {
            data2 = new FastBuffer(data2.buffer, data2.byteOffset, data2.length - 4);
          }
          this._deflate[kCallback] = null;
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          if (fin && this.params[`${endpoint}_no_context_takeover`]) {
            this._deflate.reset();
          }
          callback(null, data2);
        });
      }
    };
    module.exports = PerMessageDeflate2;
    function deflateOnData(chunk) {
      this[kBuffers].push(chunk);
      this[kTotalLength] += chunk.length;
    }
    function inflateOnData(chunk) {
      this[kTotalLength] += chunk.length;
      if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
        this[kBuffers].push(chunk);
        return;
      }
      this[kError] = new RangeError("Max payload size exceeded");
      this[kError].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
      this[kError][kStatusCode] = 1009;
      this.removeListener("data", inflateOnData);
      this.reset();
    }
    function inflateOnError(err) {
      this[kPerMessageDeflate]._inflate = null;
      if (this[kError]) {
        this[kCallback](this[kError]);
        return;
      }
      err[kStatusCode] = 1007;
      this[kCallback](err);
    }
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/validation.js
var require_validation = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/validation.js"(exports, module) {
    "use strict";
    var { isUtf8 } = __require("buffer");
    var { hasBlob } = require_constants();
    var tokenChars = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 0 - 15
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 16 - 31
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      // 32 - 47
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      // 48 - 63
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 64 - 79
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      // 80 - 95
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 96 - 111
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0
      // 112 - 127
    ];
    function isValidStatusCode(code) {
      return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
    }
    function _isValidUTF8(buf) {
      const len = buf.length;
      let i = 0;
      while (i < len) {
        if ((buf[i] & 128) === 0) {
          i++;
        } else if ((buf[i] & 224) === 192) {
          if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
            return false;
          }
          i += 2;
        } else if ((buf[i] & 240) === 224) {
          if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
          buf[i] === 237 && (buf[i + 1] & 224) === 160) {
            return false;
          }
          i += 3;
        } else if ((buf[i] & 248) === 240) {
          if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
          buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
            return false;
          }
          i += 4;
        } else {
          return false;
        }
      }
      return true;
    }
    function isBlob(value) {
      return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
    }
    module.exports = {
      isBlob,
      isValidStatusCode,
      isValidUTF8: _isValidUTF8,
      tokenChars
    };
    if (isUtf8) {
      module.exports.isValidUTF8 = function(buf) {
        return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
      };
    } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
      try {
        const isValidUTF8 = __require("utf-8-validate");
        module.exports.isValidUTF8 = function(buf) {
          return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/receiver.js
var require_receiver = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/receiver.js"(exports, module) {
    "use strict";
    var { Writable } = __require("stream");
    var PerMessageDeflate2 = require_permessage_deflate();
    var {
      BINARY_TYPES,
      EMPTY_BUFFER,
      kStatusCode,
      kWebSocket
    } = require_constants();
    var { concat, toArrayBuffer, unmask } = require_buffer_util();
    var { isValidStatusCode, isValidUTF8 } = require_validation();
    var FastBuffer = Buffer[Symbol.species];
    var GET_INFO = 0;
    var GET_PAYLOAD_LENGTH_16 = 1;
    var GET_PAYLOAD_LENGTH_64 = 2;
    var GET_MASK = 3;
    var GET_DATA = 4;
    var INFLATING = 5;
    var DEFER_EVENT = 6;
    var Receiver2 = class extends Writable {
      /**
       * Creates a Receiver instance.
       *
       * @param {Object} [options] Options object
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {String} [options.binaryType=nodebuffer] The type for binary data
       * @param {Object} [options.extensions] An object containing the negotiated
       *     extensions
       * @param {Boolean} [options.isServer=false] Specifies whether to operate in
       *     client or server mode
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       */
      constructor(options = {}) {
        super();
        this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
        this._binaryType = options.binaryType || BINARY_TYPES[0];
        this._extensions = options.extensions || {};
        this._isServer = !!options.isServer;
        this._maxBufferedChunks = options.maxBufferedChunks | 0;
        this._maxFragments = options.maxFragments | 0;
        this._maxPayload = options.maxPayload | 0;
        this._skipUTF8Validation = !!options.skipUTF8Validation;
        this[kWebSocket] = void 0;
        this._bufferedBytes = 0;
        this._buffers = [];
        this._compressed = false;
        this._payloadLength = 0;
        this._mask = void 0;
        this._fragmented = 0;
        this._masked = false;
        this._fin = false;
        this._opcode = 0;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._numFragments = 0;
        this._fragments = [];
        this._errored = false;
        this._loop = false;
        this._state = GET_INFO;
      }
      /**
       * Implements `Writable.prototype._write()`.
       *
       * @param {Buffer} chunk The chunk of data to write
       * @param {String} encoding The character encoding of `chunk`
       * @param {Function} cb Callback
       * @private
       */
      _write(chunk, encoding, cb) {
        if (this._opcode === 8 && this._state == GET_INFO) return cb();
        if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
          cb(
            this.createError(
              RangeError,
              "Too many buffered chunks",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            )
          );
          return;
        }
        this._bufferedBytes += chunk.length;
        this._buffers.push(chunk);
        this.startLoop(cb);
      }
      /**
       * Consumes `n` bytes from the buffered data.
       *
       * @param {Number} n The number of bytes to consume
       * @return {Buffer} The consumed bytes
       * @private
       */
      consume(n) {
        this._bufferedBytes -= n;
        if (n === this._buffers[0].length) return this._buffers.shift();
        if (n < this._buffers[0].length) {
          const buf = this._buffers[0];
          this._buffers[0] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + n,
            buf.length - n
          );
          return new FastBuffer(buf.buffer, buf.byteOffset, n);
        }
        const dst = Buffer.allocUnsafe(n);
        do {
          const buf = this._buffers[0];
          const offset = dst.length - n;
          if (n >= buf.length) {
            dst.set(this._buffers.shift(), offset);
          } else {
            dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
            this._buffers[0] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
          }
          n -= buf.length;
        } while (n > 0);
        return dst;
      }
      /**
       * Starts the parsing loop.
       *
       * @param {Function} cb Callback
       * @private
       */
      startLoop(cb) {
        this._loop = true;
        do {
          switch (this._state) {
            case GET_INFO:
              this.getInfo(cb);
              break;
            case GET_PAYLOAD_LENGTH_16:
              this.getPayloadLength16(cb);
              break;
            case GET_PAYLOAD_LENGTH_64:
              this.getPayloadLength64(cb);
              break;
            case GET_MASK:
              this.getMask();
              break;
            case GET_DATA:
              this.getData(cb);
              break;
            case INFLATING:
            case DEFER_EVENT:
              this._loop = false;
              return;
          }
        } while (this._loop);
        if (!this._errored) cb();
      }
      /**
       * Reads the first two bytes of a frame.
       *
       * @param {Function} cb Callback
       * @private
       */
      getInfo(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        let buf = this._buffers[0];
        if (buf.length > 2) {
          this._bufferedBytes -= 2;
          this._buffers[0] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + 2,
            buf.length - 2
          );
        } else {
          buf = this.consume(2);
        }
        if ((buf[0] & 48) !== 0) {
          const error = this.createError(
            RangeError,
            "RSV2 and RSV3 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_2_3"
          );
          cb(error);
          return;
        }
        const compressed = (buf[0] & 64) === 64;
        if (compressed && !this._extensions[PerMessageDeflate2.extensionName]) {
          const error = this.createError(
            RangeError,
            "RSV1 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          cb(error);
          return;
        }
        this._fin = (buf[0] & 128) === 128;
        this._opcode = buf[0] & 15;
        this._payloadLength = buf[1] & 127;
        if (this._opcode === 0) {
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (!this._fragmented) {
            const error = this.createError(
              RangeError,
              "invalid opcode 0",
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            const error = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._compressed = compressed;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            const error = this.createError(
              RangeError,
              "FIN must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_FIN"
            );
            cb(error);
            return;
          }
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            const error = this.createError(
              RangeError,
              `invalid payload length ${this._payloadLength}`,
              true,
              1002,
              "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
            );
            cb(error);
            return;
          }
        } else {
          const error = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            true,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          cb(error);
          return;
        }
        if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
        this._masked = (buf[1] & 128) === 128;
        if (this._isServer) {
          if (!this._masked) {
            const error = this.createError(
              RangeError,
              "MASK must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_MASK"
            );
            cb(error);
            return;
          }
        } else if (this._masked) {
          const error = this.createError(
            RangeError,
            "MASK must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_MASK"
          );
          cb(error);
          return;
        }
        if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
        else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
        else this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+16).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength16(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0);
        this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+64).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength64(cb) {
        if (this._bufferedBytes < 8) {
          this._loop = false;
          return;
        }
        const buf = this.consume(8);
        const num = buf.readUInt32BE(0);
        if (num > Math.pow(2, 53 - 32) - 1) {
          const error = this.createError(
            RangeError,
            "Unsupported WebSocket frame: payload length > 2^53 - 1",
            false,
            1009,
            "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
          );
          cb(error);
          return;
        }
        this._payloadLength = num * Math.pow(2, 32) + buf.readUInt32BE(4);
        this.haveLength(cb);
      }
      /**
       * Payload length has been read.
       *
       * @param {Function} cb Callback
       * @private
       */
      haveLength(cb) {
        if (this._payloadLength && this._opcode < 8) {
          this._totalPayloadLength += this._payloadLength;
          if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
            const error = this.createError(
              RangeError,
              "Max payload size exceeded",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            cb(error);
            return;
          }
        }
        if (this._masked) this._state = GET_MASK;
        else this._state = GET_DATA;
      }
      /**
       * Reads mask bytes.
       *
       * @private
       */
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = false;
          return;
        }
        this._mask = this.consume(4);
        this._state = GET_DATA;
      }
      /**
       * Reads data bytes.
       *
       * @param {Function} cb Callback
       * @private
       */
      getData(cb) {
        let data = EMPTY_BUFFER;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = false;
            return;
          }
          data = this.consume(this._payloadLength);
          if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
            unmask(data, this._mask);
          }
        }
        this._mask = void 0;
        if (this._opcode > 7) {
          this.controlMessage(data, cb);
          return;
        }
        if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
          const error = this.createError(
            RangeError,
            "Too many message fragments",
            false,
            1008,
            "WS_ERR_TOO_MANY_BUFFERED_PARTS"
          );
          cb(error);
          return;
        }
        if (this._compressed) {
          this._state = INFLATING;
          this.decompress(data, cb);
          return;
        }
        if (data.length) {
          this._messageLength = this._totalPayloadLength;
          this._fragments.push(data);
        }
        this.dataMessage(cb);
      }
      /**
       * Decompresses data.
       *
       * @param {Buffer} data Compressed data
       * @param {Function} cb Callback
       * @private
       */
      decompress(data, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        perMessageDeflate.decompress(data, this._fin, (err, buf) => {
          if (err) return cb(err);
          if (buf.length) {
            this._messageLength += buf.length;
            if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
              const error = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error);
              return;
            }
            this._fragments.push(buf);
          }
          this.dataMessage(cb);
          if (this._state === GET_INFO) this.startLoop(cb);
        });
      }
      /**
       * Handles a data message.
       *
       * @param {Function} cb Callback
       * @private
       */
      dataMessage(cb) {
        if (!this._fin) {
          this._state = GET_INFO;
          return;
        }
        const messageLength = this._messageLength;
        const fragments = this._fragments;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragmented = 0;
        this._numFragments = 0;
        this._fragments = [];
        if (this._opcode === 2) {
          let data;
          if (this._binaryType === "nodebuffer") {
            data = concat(fragments, messageLength);
          } else if (this._binaryType === "arraybuffer") {
            data = toArrayBuffer(concat(fragments, messageLength));
          } else if (this._binaryType === "blob") {
            data = new Blob(fragments);
          } else {
            data = fragments;
          }
          if (this._allowSynchronousEvents) {
            this.emit("message", data, true);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", data, true);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        } else {
          const buf = concat(fragments, messageLength);
          if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
            const error = this.createError(
              Error,
              "invalid UTF-8 sequence",
              true,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            cb(error);
            return;
          }
          if (this._state === INFLATING || this._allowSynchronousEvents) {
            this.emit("message", buf, false);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", buf, false);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
      }
      /**
       * Handles a control message.
       *
       * @param {Buffer} data Data to handle
       * @return {(Error|RangeError|undefined)} A possible error
       * @private
       */
      controlMessage(data, cb) {
        if (this._opcode === 8) {
          if (data.length === 0) {
            this._loop = false;
            this.emit("conclude", 1005, EMPTY_BUFFER);
            this.end();
          } else {
            const code = data.readUInt16BE(0);
            if (!isValidStatusCode(code)) {
              const error = this.createError(
                RangeError,
                `invalid status code ${code}`,
                true,
                1002,
                "WS_ERR_INVALID_CLOSE_CODE"
              );
              cb(error);
              return;
            }
            const buf = new FastBuffer(
              data.buffer,
              data.byteOffset + 2,
              data.length - 2
            );
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error);
              return;
            }
            this._loop = false;
            this.emit("conclude", code, buf);
            this.end();
          }
          this._state = GET_INFO;
          return;
        }
        if (this._allowSynchronousEvents) {
          this.emit(this._opcode === 9 ? "ping" : "pong", data);
          this._state = GET_INFO;
        } else {
          this._state = DEFER_EVENT;
          setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", data);
            this._state = GET_INFO;
            this.startLoop(cb);
          });
        }
      }
      /**
       * Builds an error object.
       *
       * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
       * @param {String} message The error message
       * @param {Boolean} prefix Specifies whether or not to add a default prefix to
       *     `message`
       * @param {Number} statusCode The status code
       * @param {String} errorCode The exposed error code
       * @return {(Error|RangeError)} The error
       * @private
       */
      createError(ErrorCtor, message, prefix, statusCode, errorCode) {
        this._loop = false;
        this._errored = true;
        const err = new ErrorCtor(
          prefix ? `Invalid WebSocket frame: ${message}` : message
        );
        Error.captureStackTrace(err, this.createError);
        err.code = errorCode;
        err[kStatusCode] = statusCode;
        return err;
      }
    };
    module.exports = Receiver2;
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/sender.js
var require_sender = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/sender.js"(exports, module) {
    "use strict";
    var { Duplex } = __require("stream");
    var { randomFillSync } = __require("crypto");
    var {
      types: { isUint8Array }
    } = __require("util");
    var PerMessageDeflate2 = require_permessage_deflate();
    var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
    var { isBlob, isValidStatusCode } = require_validation();
    var { mask: applyMask, toBuffer } = require_buffer_util();
    var kByteLength = Symbol("kByteLength");
    var maskBuffer = Buffer.alloc(4);
    var RANDOM_POOL_SIZE = 8 * 1024;
    var randomPool;
    var randomPoolPointer = RANDOM_POOL_SIZE;
    var DEFAULT = 0;
    var DEFLATING = 1;
    var GET_BLOB_DATA = 2;
    var Sender2 = class _Sender {
      /**
       * Creates a Sender instance.
       *
       * @param {Duplex} socket The connection socket
       * @param {Object} [extensions] An object containing the negotiated extensions
       * @param {Function} [generateMask] The function used to generate the masking
       *     key
       */
      constructor(socket, extensions, generateMask) {
        this._extensions = extensions || {};
        if (generateMask) {
          this._generateMask = generateMask;
          this._maskBuffer = Buffer.alloc(4);
        }
        this._socket = socket;
        this._firstFragment = true;
        this._compress = false;
        this._bufferedBytes = 0;
        this._queue = [];
        this._state = DEFAULT;
        this.onerror = NOOP;
        this[kWebSocket] = void 0;
      }
      /**
       * Frames a piece of data according to the HyBi WebSocket protocol.
       *
       * @param {(Buffer|String)} data The data to frame
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @return {(Buffer|String)[]} The framed data
       * @public
       */
      static frame(data, options) {
        let mask;
        let merge = false;
        let offset = 2;
        let skipMasking = false;
        if (options.mask) {
          mask = options.maskBuffer || maskBuffer;
          if (options.generateMask) {
            options.generateMask(mask);
          } else {
            if (randomPoolPointer === RANDOM_POOL_SIZE) {
              if (randomPool === void 0) {
                randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
              }
              randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
              randomPoolPointer = 0;
            }
            mask[0] = randomPool[randomPoolPointer++];
            mask[1] = randomPool[randomPoolPointer++];
            mask[2] = randomPool[randomPoolPointer++];
            mask[3] = randomPool[randomPoolPointer++];
          }
          skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
          offset = 6;
        }
        let dataLength;
        if (typeof data === "string") {
          if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
            dataLength = options[kByteLength];
          } else {
            data = Buffer.from(data);
            dataLength = data.length;
          }
        } else {
          dataLength = data.length;
          merge = options.mask && options.readOnly && !skipMasking;
        }
        let payloadLength = dataLength;
        if (dataLength >= 65536) {
          offset += 8;
          payloadLength = 127;
        } else if (dataLength > 125) {
          offset += 2;
          payloadLength = 126;
        }
        const target = Buffer.allocUnsafe(merge ? dataLength + offset : offset);
        target[0] = options.fin ? options.opcode | 128 : options.opcode;
        if (options.rsv1) target[0] |= 64;
        target[1] = payloadLength;
        if (payloadLength === 126) {
          target.writeUInt16BE(dataLength, 2);
        } else if (payloadLength === 127) {
          target[2] = target[3] = 0;
          target.writeUIntBE(dataLength, 4, 6);
        }
        if (!options.mask) {
          return dataLength ? [target, data] : [target];
        }
        target[1] |= 128;
        target[offset - 4] = mask[0];
        target[offset - 3] = mask[1];
        target[offset - 2] = mask[2];
        target[offset - 1] = mask[3];
        if (!dataLength) return [target];
        if (skipMasking) return [target, data];
        if (merge) {
          applyMask(data, mask, target, offset, dataLength);
          return [target];
        }
        applyMask(data, mask, data, 0, dataLength);
        return [target, data];
      }
      /**
       * Sends a close message to the other peer.
       *
       * @param {Number} [code] The status code component of the body
       * @param {(String|Buffer)} [data] The message component of the body
       * @param {Boolean} [mask=false] Specifies whether or not to mask the message
       * @param {Function} [cb] Callback
       * @public
       */
      close(code, data, mask, cb) {
        let buf;
        if (code === void 0) {
          buf = EMPTY_BUFFER;
        } else if (typeof code !== "number" || !isValidStatusCode(code)) {
          throw new TypeError("First argument must be a valid error code number");
        } else if (data === void 0 || !data.length) {
          buf = Buffer.allocUnsafe(2);
          buf.writeUInt16BE(code, 0);
        } else {
          const length = Buffer.byteLength(data);
          if (length > 123) {
            throw new RangeError("The message must not be greater than 123 bytes");
          }
          buf = Buffer.allocUnsafe(2 + length);
          buf.writeUInt16BE(code, 0);
          if (typeof data === "string") {
            buf.write(data, 2);
          } else if (isUint8Array(data)) {
            buf.set(data, 2);
          } else {
            throw new TypeError("Second argument must be a string or a Uint8Array");
          }
        }
        const options = {
          [kByteLength]: buf.length,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: false,
          rsv1: false
        };
        if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, buf, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(buf, options), cb);
        }
      }
      /**
       * Sends a ping message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      ping(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a pong message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      pong(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a data message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Object} options Options object
       * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
       *     or text
       * @param {Boolean} [options.compress=false] Specifies whether or not to
       *     compress `data`
       * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Function} [cb] Callback
       * @public
       */
      send(data, options, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        let opcode = options.binary ? 2 : 1;
        let rsv1 = options.compress;
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (this._firstFragment) {
          this._firstFragment = false;
          if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
            rsv1 = byteLength >= perMessageDeflate._threshold;
          }
          this._compress = rsv1;
        } else {
          rsv1 = false;
          opcode = 0;
        }
        if (options.fin) this._firstFragment = true;
        const opts = {
          [kByteLength]: byteLength,
          fin: options.fin,
          generateMask: this._generateMask,
          mask: options.mask,
          maskBuffer: this._maskBuffer,
          opcode,
          readOnly,
          rsv1
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, this._compress, opts, cb]);
          } else {
            this.getBlobData(data, this._compress, opts, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, this._compress, opts, cb]);
        } else {
          this.dispatch(data, this._compress, opts, cb);
        }
      }
      /**
       * Gets the contents of a blob as binary data.
       *
       * @param {Blob} blob The blob
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     the data
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      getBlobData(blob, compress, options, cb) {
        this._bufferedBytes += options[kByteLength];
        this._state = GET_BLOB_DATA;
        blob.arrayBuffer().then((arrayBuffer) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while the blob was being read"
            );
            process.nextTick(callCallbacks, this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          const data = toBuffer(arrayBuffer);
          if (!compress) {
            this._state = DEFAULT;
            this.sendFrame(_Sender.frame(data, options), cb);
            this.dequeue();
          } else {
            this.dispatch(data, compress, options, cb);
          }
        }).catch((err) => {
          process.nextTick(onError, this, err, cb);
        });
      }
      /**
       * Dispatches a message.
       *
       * @param {(Buffer|String)} data The message to send
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     `data`
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      dispatch(data, compress, options, cb) {
        if (!compress) {
          this.sendFrame(_Sender.frame(data, options), cb);
          return;
        }
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        this._bufferedBytes += options[kByteLength];
        this._state = DEFLATING;
        perMessageDeflate.compress(data, options.fin, (_, buf) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while data was being compressed"
            );
            callCallbacks(this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          this._state = DEFAULT;
          options.readOnly = false;
          this.sendFrame(_Sender.frame(buf, options), cb);
          this.dequeue();
        });
      }
      /**
       * Executes queued send operations.
       *
       * @private
       */
      dequeue() {
        while (this._state === DEFAULT && this._queue.length) {
          const params = this._queue.shift();
          this._bufferedBytes -= params[3][kByteLength];
          Reflect.apply(params[0], this, params.slice(1));
        }
      }
      /**
       * Enqueues a send operation.
       *
       * @param {Array} params Send operation parameters.
       * @private
       */
      enqueue(params) {
        this._bufferedBytes += params[3][kByteLength];
        this._queue.push(params);
      }
      /**
       * Sends a frame.
       *
       * @param {(Buffer | String)[]} list The frame to send
       * @param {Function} [cb] Callback
       * @private
       */
      sendFrame(list, cb) {
        if (list.length === 2) {
          this._socket.cork();
          this._socket.write(list[0]);
          this._socket.write(list[1], cb);
          this._socket.uncork();
        } else {
          this._socket.write(list[0], cb);
        }
      }
    };
    module.exports = Sender2;
    function callCallbacks(sender, err, cb) {
      if (typeof cb === "function") cb(err);
      for (let i = 0; i < sender._queue.length; i++) {
        const params = sender._queue[i];
        const callback = params[params.length - 1];
        if (typeof callback === "function") callback(err);
      }
    }
    function onError(sender, err, cb) {
      callCallbacks(sender, err, cb);
      sender.onerror(err);
    }
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/event-target.js
var require_event_target = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/event-target.js"(exports, module) {
    "use strict";
    var { kForOnEventAttribute, kListener } = require_constants();
    var kCode = Symbol("kCode");
    var kData = Symbol("kData");
    var kError = Symbol("kError");
    var kMessage = Symbol("kMessage");
    var kReason = Symbol("kReason");
    var kTarget = Symbol("kTarget");
    var kType = Symbol("kType");
    var kWasClean = Symbol("kWasClean");
    var Event = class {
      /**
       * Create a new `Event`.
       *
       * @param {String} type The name of the event
       * @throws {TypeError} If the `type` argument is not specified
       */
      constructor(type) {
        this[kTarget] = null;
        this[kType] = type;
      }
      /**
       * @type {*}
       */
      get target() {
        return this[kTarget];
      }
      /**
       * @type {String}
       */
      get type() {
        return this[kType];
      }
    };
    Object.defineProperty(Event.prototype, "target", { enumerable: true });
    Object.defineProperty(Event.prototype, "type", { enumerable: true });
    var CloseEvent = class extends Event {
      /**
       * Create a new `CloseEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {Number} [options.code=0] The status code explaining why the
       *     connection was closed
       * @param {String} [options.reason=''] A human-readable string explaining why
       *     the connection was closed
       * @param {Boolean} [options.wasClean=false] Indicates whether or not the
       *     connection was cleanly closed
       */
      constructor(type, options = {}) {
        super(type);
        this[kCode] = options.code === void 0 ? 0 : options.code;
        this[kReason] = options.reason === void 0 ? "" : options.reason;
        this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
      }
      /**
       * @type {Number}
       */
      get code() {
        return this[kCode];
      }
      /**
       * @type {String}
       */
      get reason() {
        return this[kReason];
      }
      /**
       * @type {Boolean}
       */
      get wasClean() {
        return this[kWasClean];
      }
    };
    Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
    var ErrorEvent = class extends Event {
      /**
       * Create a new `ErrorEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.error=null] The error that generated this event
       * @param {String} [options.message=''] The error message
       */
      constructor(type, options = {}) {
        super(type);
        this[kError] = options.error === void 0 ? null : options.error;
        this[kMessage] = options.message === void 0 ? "" : options.message;
      }
      /**
       * @type {*}
       */
      get error() {
        return this[kError];
      }
      /**
       * @type {String}
       */
      get message() {
        return this[kMessage];
      }
    };
    Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
    Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
    var MessageEvent = class extends Event {
      /**
       * Create a new `MessageEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.data=null] The message content
       */
      constructor(type, options = {}) {
        super(type);
        this[kData] = options.data === void 0 ? null : options.data;
      }
      /**
       * @type {*}
       */
      get data() {
        return this[kData];
      }
    };
    Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
    var EventTarget = {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(type, handler, options = {}) {
        for (const listener of this.listeners(type)) {
          if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            return;
          }
        }
        let wrapper;
        if (type === "message") {
          wrapper = function onMessage(data, isBinary) {
            const event = new MessageEvent("message", {
              data: isBinary ? data : data.toString()
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "close") {
          wrapper = function onClose(code, message) {
            const event = new CloseEvent("close", {
              code,
              reason: message.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "error") {
          wrapper = function onError(error) {
            const event = new ErrorEvent("error", {
              error,
              message: error.message
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "open") {
          wrapper = function onOpen() {
            const event = new Event("open");
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else {
          return;
        }
        wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
        wrapper[kListener] = handler;
        if (options.once) {
          this.once(type, wrapper);
        } else {
          this.on(type, wrapper);
        }
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(type, handler) {
        for (const listener of this.listeners(type)) {
          if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            this.removeListener(type, listener);
            break;
          }
        }
      }
    };
    module.exports = {
      CloseEvent,
      ErrorEvent,
      Event,
      EventTarget,
      MessageEvent
    };
    function callListener(listener, thisArg, event) {
      if (typeof listener === "object" && listener.handleEvent) {
        listener.handleEvent.call(listener, event);
      } else {
        listener.call(thisArg, event);
      }
    }
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/extension.js
var require_extension = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/extension.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function push(dest, name, elem) {
      if (dest[name] === void 0) dest[name] = [elem];
      else dest[name].push(elem);
    }
    function parse(header) {
      const offers = /* @__PURE__ */ Object.create(null);
      let params = /* @__PURE__ */ Object.create(null);
      let mustUnescape = false;
      let isEscaping = false;
      let inQuotes = false;
      let extensionName;
      let paramName;
      let start = -1;
      let code = -1;
      let end = -1;
      let i = 0;
      for (; i < header.length; i++) {
        code = header.charCodeAt(i);
        if (extensionName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            const name = header.slice(start, end);
            if (code === 44) {
              push(offers, name, params);
              params = /* @__PURE__ */ Object.create(null);
            } else {
              extensionName = name;
            }
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else if (paramName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (code === 32 || code === 9) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            push(params, header.slice(start, end), true);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            start = end = -1;
          } else if (code === 61 && start !== -1 && end === -1) {
            paramName = header.slice(start, i);
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else {
          if (isEscaping) {
            if (tokenChars[code] !== 1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (start === -1) start = i;
            else if (!mustUnescape) mustUnescape = true;
            isEscaping = false;
          } else if (inQuotes) {
            if (tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (code === 34 && start !== -1) {
              inQuotes = false;
              end = i;
            } else if (code === 92) {
              isEscaping = true;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
            inQuotes = true;
          } else if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (start !== -1 && (code === 32 || code === 9)) {
            if (end === -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            let value = header.slice(start, end);
            if (mustUnescape) {
              value = value.replace(/\\/g, "");
              mustUnescape = false;
            }
            push(params, paramName, value);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            paramName = void 0;
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
      }
      if (start === -1 || inQuotes || code === 32 || code === 9) {
        throw new SyntaxError("Unexpected end of input");
      }
      if (end === -1) end = i;
      const token = header.slice(start, end);
      if (extensionName === void 0) {
        push(offers, token, params);
      } else {
        if (paramName === void 0) {
          push(params, token, true);
        } else if (mustUnescape) {
          push(params, paramName, token.replace(/\\/g, ""));
        } else {
          push(params, paramName, token);
        }
        push(offers, extensionName, params);
      }
      return offers;
    }
    function format(extensions) {
      return Object.keys(extensions).map((extension2) => {
        let configurations = extensions[extension2];
        if (!Array.isArray(configurations)) configurations = [configurations];
        return configurations.map((params) => {
          return [extension2].concat(
            Object.keys(params).map((k) => {
              let values = params[k];
              if (!Array.isArray(values)) values = [values];
              return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
            })
          ).join("; ");
        }).join(", ");
      }).join(", ");
    }
    module.exports = { format, parse };
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/websocket.js
var require_websocket = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/websocket.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var https = __require("https");
    var http = __require("http");
    var net = __require("net");
    var querystring = __require("querystring");
    var tls = __require("tls");
    var { randomBytes: randomBytes5, createHash: createHash5 } = __require("crypto");
    var { Duplex, Readable } = __require("stream");
    var { URL: URL2 } = __require("url");
    var PerMessageDeflate2 = require_permessage_deflate();
    var Receiver2 = require_receiver();
    var Sender2 = require_sender();
    var { isBlob } = require_validation();
    var {
      BINARY_TYPES,
      CLOSE_TIMEOUT,
      EMPTY_BUFFER,
      GUID,
      kForOnEventAttribute,
      kListener,
      kStatusCode,
      kWebSocket,
      NOOP
    } = require_constants();
    var {
      EventTarget: { addEventListener, removeEventListener }
    } = require_event_target();
    var { format, parse } = require_extension();
    var { toBuffer } = require_buffer_util();
    var kAborted = Symbol("kAborted");
    var protocolVersions = [8, 13];
    var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    var WebSocket3 = class _WebSocket extends EventEmitter {
      /**
       * Create a new `WebSocket`.
       *
       * @param {(String|URL)} address The URL to which to connect
       * @param {(String|String[])} [protocols] The subprotocols
       * @param {Object} [options] Connection options
       */
      constructor(address, protocols, options) {
        super();
        this._binaryType = BINARY_TYPES[0];
        this._closeCode = 1006;
        this._closeFrameReceived = false;
        this._closeFrameSent = false;
        this._closeMessage = EMPTY_BUFFER;
        this._closeTimer = null;
        this._errorEmitted = false;
        this._extensions = {};
        this._paused = false;
        this._protocol = "";
        this._readyState = _WebSocket.CONNECTING;
        this._receiver = null;
        this._sender = null;
        this._socket = null;
        if (address !== null) {
          this._bufferedAmount = 0;
          this._isServer = false;
          this._redirects = 0;
          if (protocols === void 0) {
            if (!options || options.protocols === void 0) {
              protocols = [];
            } else if (Array.isArray(options.protocols)) {
              protocols = options.protocols;
            } else {
              protocols = [options.protocols];
            }
          } else if (!Array.isArray(protocols)) {
            if (typeof protocols === "object" && protocols !== null) {
              options = protocols;
              if (options.protocols === void 0) {
                protocols = [];
              } else if (Array.isArray(options.protocols)) {
                protocols = options.protocols;
              } else {
                protocols = [options.protocols];
              }
            } else {
              protocols = [protocols];
            }
          }
          options = initAsClient(this, address, protocols, options);
        } else {
          this._isServer = true;
        }
        if (options.autoPong) {
          this._autoPong = true;
          this._autoPongComplete = () => autoPongComplete(this);
          this._pendingAutoPongs = 0;
          this._maxPendingAutoPongs = options.maxPendingAutoPongs | 0;
        }
        this._closeTimeout = options.closeTimeout;
      }
      /**
       * For historical reasons, the custom "nodebuffer" type is used by the default
       * instead of "blob".
       *
       * @type {String}
       */
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(type) {
        if (!BINARY_TYPES.includes(type)) return;
        this._binaryType = type;
        if (this._receiver) this._receiver._binaryType = type;
      }
      /**
       * @type {Number}
       */
      get bufferedAmount() {
        if (!this._socket) return this._bufferedAmount;
        return this._socket._writableState.length + this._sender._bufferedBytes;
      }
      /**
       * @type {String}
       */
      get extensions() {
        return Object.keys(this._extensions).join();
      }
      /**
       * @type {Boolean}
       */
      get isPaused() {
        return this._paused;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onclose() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onerror() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onopen() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onmessage() {
        return null;
      }
      /**
       * @type {String}
       */
      get protocol() {
        return this._protocol;
      }
      /**
       * @type {Number}
       */
      get readyState() {
        return this._readyState;
      }
      /**
       * @type {String}
       */
      get url() {
        return this._url;
      }
      /**
       * Set up the socket and the internal resources.
       *
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Object} options Options object
       * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message size
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @private
       */
      setSocket(socket, head, options) {
        const receiver = new Receiver2({
          allowSynchronousEvents: options.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxBufferedChunks: options.maxBufferedChunks,
          maxFragments: options.maxFragments,
          maxPayload: options.maxPayload,
          skipUTF8Validation: options.skipUTF8Validation
        });
        const sender = new Sender2(socket, this._extensions, options.generateMask);
        this._receiver = receiver;
        this._sender = sender;
        this._socket = socket;
        receiver[kWebSocket] = this;
        sender[kWebSocket] = this;
        socket[kWebSocket] = this;
        receiver.on("conclude", receiverOnConclude);
        receiver.on("drain", receiverOnDrain);
        receiver.on("error", receiverOnError);
        receiver.on("message", receiverOnMessage);
        receiver.on("ping", receiverOnPing);
        receiver.on("pong", receiverOnPong);
        sender.onerror = senderOnError;
        if (socket.setTimeout) socket.setTimeout(0);
        if (socket.setNoDelay) socket.setNoDelay();
        if (head.length > 0) socket.unshift(head);
        socket.on("close", socketOnClose);
        socket.on("data", socketOnData);
        socket.on("end", socketOnEnd);
        socket.on("error", socketOnError);
        this._readyState = _WebSocket.OPEN;
        this.emit("open");
      }
      /**
       * Emit the `'close'` event.
       *
       * @private
       */
      emitClose() {
        if (!this._socket) {
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        if (this._extensions[PerMessageDeflate2.extensionName]) {
          this._extensions[PerMessageDeflate2.extensionName].cleanup();
        }
        this._receiver.removeAllListeners();
        this._readyState = _WebSocket.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
      }
      /**
       * Start a closing handshake.
       *
       *          +----------+   +-----------+   +----------+
       *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
       *    |     +----------+   +-----------+   +----------+     |
       *          +----------+   +-----------+         |
       * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
       *          +----------+   +-----------+   |
       *    |           |                        |   +---+        |
       *                +------------------------+-->|fin| - - - -
       *    |         +---+                      |   +---+
       *     - - - - -|fin|<---------------------+
       *              +---+
       *
       * @param {Number} [code] Status code explaining why the connection is closing
       * @param {(String|Buffer)} [data] The reason why the connection is
       *     closing
       * @public
       */
      close(code, data) {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this.readyState === _WebSocket.CLOSING) {
          if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
            this._socket.end();
          }
          return;
        }
        this._sender.close(code, data, !this._isServer, (err) => {
          if (err) return;
          this._closeFrameSent = true;
          if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
            this._socket.end();
          }
        });
        this._readyState = _WebSocket.CLOSING;
        setCloseTimer(this);
      }
      /**
       * Pause the socket.
       *
       * @public
       */
      pause() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = true;
        this._socket.pause();
      }
      /**
       * Send a ping.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the ping is sent
       * @public
       */
      ping(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.ping(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Send a pong.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the pong is sent
       * @public
       */
      pong(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.pong(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Resume the socket.
       *
       * @public
       */
      resume() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = false;
        if (!this._receiver._writableState.needDrain) this._socket.resume();
      }
      /**
       * Send a data message.
       *
       * @param {*} data The message to send
       * @param {Object} [options] Options object
       * @param {Boolean} [options.binary] Specifies whether `data` is binary or
       *     text
       * @param {Boolean} [options.compress] Specifies whether or not to compress
       *     `data`
       * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when data is written out
       * @public
       */
      send(data, options, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof options === "function") {
          cb = options;
          options = {};
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        const opts = {
          binary: typeof data !== "string",
          mask: !this._isServer,
          compress: true,
          fin: true,
          ...options
        };
        if (!this._extensions[PerMessageDeflate2.extensionName]) {
          opts.compress = false;
        }
        this._sender.send(data || EMPTY_BUFFER, opts, cb);
      }
      /**
       * Forcibly close the connection.
       *
       * @public
       */
      terminate() {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this._socket) {
          this._readyState = _WebSocket.CLOSING;
          this._socket.destroy();
        }
      }
    };
    Object.defineProperty(WebSocket3, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket3.prototype, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket3, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket3.prototype, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket3, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket3.prototype, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket3, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    Object.defineProperty(WebSocket3.prototype, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    [
      "binaryType",
      "bufferedAmount",
      "extensions",
      "isPaused",
      "protocol",
      "readyState",
      "url"
    ].forEach((property) => {
      Object.defineProperty(WebSocket3.prototype, property, { enumerable: true });
    });
    ["open", "error", "close", "message"].forEach((method) => {
      Object.defineProperty(WebSocket3.prototype, `on${method}`, {
        enumerable: true,
        get() {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) return listener[kListener];
          }
          return null;
        },
        set(handler) {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) {
              this.removeListener(method, listener);
              break;
            }
          }
          if (typeof handler !== "function") return;
          this.addEventListener(method, handler, {
            [kForOnEventAttribute]: true
          });
        }
      });
    });
    WebSocket3.prototype.addEventListener = addEventListener;
    WebSocket3.prototype.removeEventListener = removeEventListener;
    module.exports = WebSocket3;
    function initAsClient(websocket, address, protocols, options) {
      const opts = {
        allowSynchronousEvents: true,
        autoPong: true,
        closeTimeout: CLOSE_TIMEOUT,
        protocolVersion: protocolVersions[1],
        maxBufferedChunks: 256 * 1024,
        maxFragments: 16 * 1024,
        maxPayload: 100 * 1024 * 1024,
        maxPendingAutoPongs: 60,
        skipUTF8Validation: false,
        perMessageDeflate: true,
        followRedirects: false,
        maxRedirects: 10,
        ...options,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        protocols: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      if (!protocolVersions.includes(opts.protocolVersion)) {
        throw new RangeError(
          `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
        );
      }
      let parsedUrl;
      if (address instanceof URL2) {
        parsedUrl = address;
      } else {
        try {
          parsedUrl = new URL2(address);
        } catch {
          throw new SyntaxError(`Invalid URL: ${address}`);
        }
      }
      if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") {
        parsedUrl = new URL2(parsedUrl);
        parsedUrl.protocol = parsedUrl.protocol === "http:" ? "ws:" : "wss:";
      }
      websocket._url = parsedUrl.href;
      const isSecure = parsedUrl.protocol === "wss:";
      const isIpcUrl = parsedUrl.protocol === "ws+unix:";
      let invalidUrlMessage;
      if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
        invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
      } else if (isIpcUrl && !parsedUrl.pathname) {
        invalidUrlMessage = "The URL's pathname is empty";
      } else if (parsedUrl.hash) {
        invalidUrlMessage = "The URL contains a fragment identifier";
      }
      if (invalidUrlMessage) {
        const err = new SyntaxError(invalidUrlMessage);
        if (websocket._redirects === 0) {
          throw err;
        } else {
          emitErrorAndClose(websocket, err);
          return;
        }
      }
      const defaultPort = isSecure ? 443 : 80;
      const key = randomBytes5(16).toString("base64");
      const request = isSecure ? https.request : http.request;
      const protocolSet = /* @__PURE__ */ new Set();
      let perMessageDeflate;
      opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
      opts.defaultPort = opts.defaultPort || defaultPort;
      opts.port = parsedUrl.port || defaultPort;
      opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
      opts.headers = {
        ...opts.headers,
        "Sec-WebSocket-Version": opts.protocolVersion,
        "Sec-WebSocket-Key": key,
        Connection: "Upgrade",
        Upgrade: "websocket"
      };
      opts.path = parsedUrl.pathname + parsedUrl.search;
      opts.timeout = opts.handshakeTimeout;
      if (opts.perMessageDeflate) {
        perMessageDeflate = new PerMessageDeflate2({
          ...opts.perMessageDeflate,
          isServer: false,
          maxPayload: opts.maxPayload
        });
        opts.headers["Sec-WebSocket-Extensions"] = format({
          [PerMessageDeflate2.extensionName]: perMessageDeflate.offer()
        });
      }
      if (protocols.length) {
        for (const protocol of protocols) {
          if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
            throw new SyntaxError(
              "An invalid or duplicated subprotocol was specified"
            );
          }
          protocolSet.add(protocol);
        }
        opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
      }
      if (opts.origin) {
        if (opts.protocolVersion < 13) {
          opts.headers["Sec-WebSocket-Origin"] = opts.origin;
        } else {
          opts.headers.Origin = opts.origin;
        }
      }
      if (parsedUrl.username || parsedUrl.password) {
        const username = querystring.unescape(parsedUrl.username);
        const password = querystring.unescape(parsedUrl.password);
        opts.auth = `${username}:${password}`;
      }
      if (isIpcUrl) {
        const i = opts.path.indexOf(":");
        if (i === -1) {
          opts.socketPath = opts.path;
          opts.path = "";
        } else {
          opts.socketPath = opts.path.slice(0, i);
          opts.path = opts.path.slice(i + 1);
        }
      }
      let req;
      if (opts.followRedirects) {
        if (websocket._redirects === 0) {
          websocket._originalIpc = isIpcUrl;
          websocket._originalSecure = isSecure;
          websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
          const headers = options && options.headers;
          options = { ...options, headers: {} };
          if (headers) {
            for (const [key2, value] of Object.entries(headers)) {
              options.headers[key2.toLowerCase()] = value;
            }
          }
        } else if (websocket.listenerCount("redirect") === 0) {
          const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
          if (!isSameHost || websocket._originalSecure && !isSecure) {
            delete opts.headers.authorization;
            delete opts.headers.cookie;
            if (!isSameHost) delete opts.headers.host;
            opts.auth = void 0;
          }
        }
        if (opts.auth && !options.headers.authorization) {
          options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
        }
        try {
          req = websocket._req = request(opts);
        } catch (err) {
          if (websocket._redirects === 0) throw err;
          emitErrorAndClose(websocket, err);
          return;
        }
        if (websocket._redirects) {
          websocket.emit("redirect", websocket.url, req);
        }
      } else {
        req = websocket._req = request(opts);
      }
      if (opts.timeout) {
        req.on("timeout", () => {
          abortHandshake(websocket, req, "Opening handshake has timed out");
        });
      }
      req.on("error", (err) => {
        if (req === null || req[kAborted]) return;
        req = websocket._req = null;
        emitErrorAndClose(websocket, err);
      });
      req.on("response", (res) => {
        const location = res.headers.location;
        const statusCode = res.statusCode;
        if (location && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
          if (++websocket._redirects > opts.maxRedirects) {
            abortHandshake(websocket, req, "Maximum redirects exceeded");
            return;
          }
          req.abort();
          let addr;
          try {
            addr = new URL2(location, address);
          } catch (e) {
            const err = new SyntaxError(`Invalid URL: ${location}`);
            emitErrorAndClose(websocket, err);
            return;
          }
          initAsClient(websocket, addr, protocols, options);
        } else if (!websocket.emit("unexpected-response", req, res)) {
          abortHandshake(
            websocket,
            req,
            `Unexpected server response: ${res.statusCode}`
          );
        }
      });
      req.on("upgrade", (res, socket, head) => {
        websocket.emit("upgrade", res);
        if (websocket.readyState !== WebSocket3.CONNECTING) return;
        req = websocket._req = null;
        const upgrade = res.headers.upgrade;
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          abortHandshake(websocket, socket, "Invalid Upgrade header");
          return;
        }
        const digest = createHash5("sha1").update(key + GUID).digest("base64");
        if (res.headers["sec-websocket-accept"] !== digest) {
          abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        const serverProt = res.headers["sec-websocket-protocol"];
        let protError;
        if (serverProt !== void 0) {
          if (!protocolSet.size) {
            protError = "Server sent a subprotocol but none was requested";
          } else if (!protocolSet.has(serverProt)) {
            protError = "Server sent an invalid subprotocol";
          }
        } else if (protocolSet.size) {
          protError = "Server sent no subprotocol";
        }
        if (protError) {
          abortHandshake(websocket, socket, protError);
          return;
        }
        if (serverProt) websocket._protocol = serverProt;
        const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
        if (secWebSocketExtensions !== void 0) {
          if (!perMessageDeflate) {
            const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          let extensions;
          try {
            extensions = parse(secWebSocketExtensions);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          const extensionNames = Object.keys(extensions);
          if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate2.extensionName) {
            const message = "Server indicated an extension that was not requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          try {
            perMessageDeflate.accept(extensions[PerMessageDeflate2.extensionName]);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          websocket._extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
        }
        websocket.setSocket(socket, head, {
          allowSynchronousEvents: opts.allowSynchronousEvents,
          generateMask: opts.generateMask,
          maxBufferedChunks: opts.maxBufferedChunks,
          maxFragments: opts.maxFragments,
          maxPayload: opts.maxPayload,
          skipUTF8Validation: opts.skipUTF8Validation
        });
      });
      if (opts.finishRequest) {
        opts.finishRequest(req, websocket);
      } else {
        req.end();
      }
      return opts;
    }
    function emitErrorAndClose(websocket, err) {
      websocket._readyState = WebSocket3.CLOSING;
      websocket._errorEmitted = true;
      websocket.emit("error", err);
      websocket.emitClose();
    }
    function netConnect(options) {
      options.path = options.socketPath;
      return net.connect(options);
    }
    function tlsConnect(options) {
      options.path = void 0;
      if (!options.servername && options.servername !== "") {
        options.servername = net.isIP(options.host) ? "" : options.host;
      }
      return tls.connect(options);
    }
    function abortHandshake(websocket, stream, message) {
      websocket._readyState = WebSocket3.CLOSING;
      const err = new Error(message);
      Error.captureStackTrace(err, abortHandshake);
      if (stream.setHeader) {
        stream[kAborted] = true;
        stream.abort();
        if (stream.socket && !stream.socket.destroyed) {
          stream.socket.destroy();
        }
        process.nextTick(emitErrorAndClose, websocket, err);
      } else {
        stream.destroy(err);
        stream.once("error", websocket.emit.bind(websocket, "error"));
        stream.once("close", websocket.emitClose.bind(websocket));
      }
    }
    function sendAfterClose(websocket, data, cb) {
      if (data) {
        const length = isBlob(data) ? data.size : toBuffer(data).length;
        if (websocket._socket) websocket._sender._bufferedBytes += length;
        else websocket._bufferedAmount += length;
      }
      if (cb) {
        const err = new Error(
          `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
        );
        process.nextTick(cb, err);
      }
    }
    function receiverOnConclude(code, reason) {
      const websocket = this[kWebSocket];
      websocket._closeFrameReceived = true;
      websocket._closeCode = code;
      if (reason.length === 0) {
        websocket._closeMessage = EMPTY_BUFFER;
      } else {
        websocket._closeMessage = Buffer.allocUnsafeSlow(reason.length);
        websocket._closeMessage.set(reason);
      }
      if (websocket._socket[kWebSocket] === void 0) return;
      websocket._socket.removeListener("data", socketOnData);
      process.nextTick(resume, websocket._socket);
      if (code === 1005) websocket.close();
      else websocket.close(code, reason);
    }
    function receiverOnDrain() {
      const websocket = this[kWebSocket];
      if (!websocket.isPaused) websocket._socket.resume();
    }
    function receiverOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket._socket[kWebSocket] !== void 0) {
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        websocket.close(err[kStatusCode]);
      }
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function receiverOnFinish() {
      this[kWebSocket].emitClose();
    }
    function receiverOnMessage(data, isBinary) {
      this[kWebSocket].emit("message", data, isBinary);
    }
    function receiverOnPing(data) {
      const websocket = this[kWebSocket];
      if (websocket._autoPong && websocket.readyState === WebSocket3.OPEN) {
        if (websocket._maxPendingAutoPongs > 0 && websocket._pendingAutoPongs >= websocket._maxPendingAutoPongs) {
          websocket.terminate();
        } else {
          websocket._pendingAutoPongs++;
          websocket.pong(data, !this._isServer, websocket._autoPongComplete);
        }
      }
      websocket.emit("ping", data);
    }
    function autoPongComplete(websocket) {
      websocket._pendingAutoPongs--;
    }
    function receiverOnPong(data) {
      this[kWebSocket].emit("pong", data);
    }
    function resume(stream) {
      stream.resume();
    }
    function senderOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket.readyState === WebSocket3.CLOSED) return;
      if (websocket.readyState === WebSocket3.OPEN) {
        websocket._readyState = WebSocket3.CLOSING;
        setCloseTimer(websocket);
      }
      this._socket.end();
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function setCloseTimer(websocket) {
      websocket._closeTimer = setTimeout(
        websocket._socket.destroy.bind(websocket._socket),
        websocket._closeTimeout
      );
    }
    function socketOnClose() {
      const websocket = this[kWebSocket];
      this.removeListener("close", socketOnClose);
      this.removeListener("data", socketOnData);
      this.removeListener("end", socketOnEnd);
      websocket._readyState = WebSocket3.CLOSING;
      if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
        const chunk = this.read(this._readableState.length);
        websocket._receiver.write(chunk);
      }
      websocket._receiver.end();
      this[kWebSocket] = void 0;
      clearTimeout(websocket._closeTimer);
      if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
        websocket.emitClose();
      } else {
        websocket._receiver.on("error", receiverOnFinish);
        websocket._receiver.on("finish", receiverOnFinish);
      }
    }
    function socketOnData(chunk) {
      if (!this[kWebSocket]._receiver.write(chunk)) {
        this.pause();
      }
    }
    function socketOnEnd() {
      const websocket = this[kWebSocket];
      websocket._readyState = WebSocket3.CLOSING;
      websocket._receiver.end();
      this.end();
    }
    function socketOnError() {
      const websocket = this[kWebSocket];
      this.removeListener("error", socketOnError);
      this.on("error", NOOP);
      if (websocket) {
        websocket._readyState = WebSocket3.CLOSING;
        this.destroy();
      }
    }
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/stream.js
var require_stream = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/stream.js"(exports, module) {
    "use strict";
    var WebSocket3 = require_websocket();
    var { Duplex } = __require("stream");
    function emitClose(stream) {
      stream.emit("close");
    }
    function duplexOnEnd() {
      if (!this.destroyed && this._writableState.finished) {
        this.destroy();
      }
    }
    function duplexOnError(err) {
      this.removeListener("error", duplexOnError);
      this.destroy();
      if (this.listenerCount("error") === 0) {
        this.emit("error", err);
      }
    }
    function createWebSocketStream2(ws, options) {
      let terminateOnDestroy = true;
      const duplex = new Duplex({
        ...options,
        autoDestroy: false,
        emitClose: false,
        objectMode: false,
        writableObjectMode: false
      });
      ws.on("message", function message(msg, isBinary) {
        const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
        if (!duplex.push(data)) ws.pause();
      });
      ws.once("error", function error(err) {
        if (duplex.destroyed) return;
        terminateOnDestroy = false;
        duplex.destroy(err);
      });
      ws.once("close", function close() {
        if (duplex.destroyed) return;
        duplex.push(null);
      });
      duplex._destroy = function(err, callback) {
        if (ws.readyState === ws.CLOSED) {
          callback(err);
          process.nextTick(emitClose, duplex);
          return;
        }
        let called = false;
        ws.once("error", function error(err2) {
          called = true;
          callback(err2);
        });
        ws.once("close", function close() {
          if (!called) callback(err);
          process.nextTick(emitClose, duplex);
        });
        if (terminateOnDestroy) ws.terminate();
      };
      duplex._final = function(callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._final(callback);
          });
          return;
        }
        if (ws._socket === null) return;
        if (ws._socket._writableState.finished) {
          callback();
          if (duplex._readableState.endEmitted) duplex.destroy();
        } else {
          ws._socket.once("finish", function finish() {
            callback();
          });
          ws.close();
        }
      };
      duplex._read = function() {
        if (ws.isPaused) ws.resume();
      };
      duplex._write = function(chunk, encoding, callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._write(chunk, encoding, callback);
          });
          return;
        }
        ws.send(chunk, callback);
      };
      duplex.on("end", duplexOnEnd);
      duplex.on("error", duplexOnError);
      return duplex;
    }
    module.exports = createWebSocketStream2;
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/subprotocol.js
var require_subprotocol = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/subprotocol.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function parse(header) {
      const protocols = /* @__PURE__ */ new Set();
      let start = -1;
      let end = -1;
      let i = 0;
      for (i; i < header.length; i++) {
        const code = header.charCodeAt(i);
        if (end === -1 && tokenChars[code] === 1) {
          if (start === -1) start = i;
        } else if (i !== 0 && (code === 32 || code === 9)) {
          if (end === -1 && start !== -1) end = i;
        } else if (code === 44) {
          if (start === -1) {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
          if (end === -1) end = i;
          const protocol2 = header.slice(start, end);
          if (protocols.has(protocol2)) {
            throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
          }
          protocols.add(protocol2);
          start = end = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${i}`);
        }
      }
      if (start === -1 || end !== -1) {
        throw new SyntaxError("Unexpected end of input");
      }
      const protocol = header.slice(start, i);
      if (protocols.has(protocol)) {
        throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
      }
      protocols.add(protocol);
      return protocols;
    }
    module.exports = { parse };
  }
});

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/websocket-server.js
var require_websocket_server = __commonJS({
  "node_modules/.pnpm/ws@8.23.1/node_modules/ws/lib/websocket-server.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var http = __require("http");
    var { Duplex } = __require("stream");
    var { createHash: createHash5 } = __require("crypto");
    var extension2 = require_extension();
    var PerMessageDeflate2 = require_permessage_deflate();
    var subprotocol2 = require_subprotocol();
    var WebSocket3 = require_websocket();
    var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer2 = class extends EventEmitter {
      /**
       * Create a `WebSocketServer` instance.
       *
       * @param {Object} options Configuration options
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Boolean} [options.autoPong=true] Specifies whether or not to
       *     automatically send a pong in response to a ping
       * @param {Number} [options.backlog=511] The maximum length of the queue of
       *     pending connections
       * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
       *     track clients
       * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
       *     wait for the closing handshake to finish after `websocket.close()` is
       *     called
       * @param {Function} [options.handleProtocols] A hook to handle protocols
       * @param {String} [options.host] The hostname where to bind the server
       * @param {Number} [options.maxBufferedChunks=262144] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=16384] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=104857600] The maximum allowed message
       *     size
       * @param {Number} [options.maxPendingAutoPongs=60] The maximum number of
       *     pending automatic pongs
       * @param {Boolean} [options.noServer=false] Enable no server mode
       * @param {String} [options.path] Accept only connections matching this path
       * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
       *     permessage-deflate
       * @param {Number} [options.port] The port where to bind the server
       * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
       *     server to use
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @param {Function} [options.verifyClient] A hook to reject connections
       * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
       *     class to use. It must be the `WebSocket` class or class that extends it
       * @param {Function} [callback] A listener for the `listening` event
       */
      constructor(options, callback) {
        super();
        options = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxBufferedChunks: 256 * 1024,
          maxFragments: 16 * 1024,
          maxPayload: 100 * 1024 * 1024,
          maxPendingAutoPongs: 60,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          closeTimeout: CLOSE_TIMEOUT,
          verifyClient: null,
          noServer: false,
          backlog: null,
          // use default (511 as implemented in net.js)
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: WebSocket3,
          ...options
        };
        if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
          throw new TypeError(
            'One and only one of the "port", "server", or "noServer" options must be specified'
          );
        }
        if (options.port != null) {
          this._server = http.createServer((req, res) => {
            const body = http.STATUS_CODES[426];
            res.writeHead(426, {
              "Content-Length": body.length,
              "Content-Type": "text/plain"
            });
            res.end(body);
          });
          this._server.listen(
            options.port,
            options.host,
            options.backlog,
            callback
          );
        } else if (options.server) {
          this._server = options.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options.perMessageDeflate === true) options.perMessageDeflate = {};
        if (options.clientTracking) {
          this.clients = /* @__PURE__ */ new Set();
          this._shouldEmitClose = false;
        }
        this.options = options;
        this._state = RUNNING;
      }
      /**
       * Returns the bound address, the address family name, and port of the server
       * as reported by the operating system if listening on an IP socket.
       * If the server is listening on a pipe or UNIX domain socket, the name is
       * returned as a string.
       *
       * @return {(Object|String|null)} The address of the server
       * @public
       */
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server) return null;
        return this._server.address();
      }
      /**
       * Stop the server from accepting new connections and emit the `'close'` event
       * when all existing connections are closed.
       *
       * @param {Function} [cb] A one-time listener for the `'close'` event
       * @public
       */
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb) this.once("close", cb);
        if (this._state === CLOSING) return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server.close(() => {
            emitClose(this);
          });
        }
      }
      /**
       * See if a given request should be handled by this server instance.
       *
       * @param {http.IncomingMessage} req Request object to inspect
       * @return {Boolean} `true` if the request is valid, else `false`
       * @public
       */
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path) return false;
        }
        return true;
      }
      /**
       * Handle a HTTP Upgrade request.
       *
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @public
       */
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version = req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message);
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key === void 0 || !keyRegex.test(key)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version !== "13" && version !== "8") {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
            "Sec-WebSocket-Version": "13, 8"
          });
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = /* @__PURE__ */ new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol2.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate2({
            ...this.options.perMessageDeflate,
            isServer: true,
            maxPayload: this.options.maxPayload
          });
          try {
            const offers = extension2.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate2.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate2.extensionName]);
              extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info = {
            origin: req.headers[`${version === "8" ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(
                extensions,
                key,
                protocols,
                req,
                socket,
                head,
                cb
              );
            });
            return;
          }
          if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
      }
      /**
       * Upgrade the connection to WebSocket.
       *
       * @param {Object} extensions The accepted extensions
       * @param {String} key The value of the `Sec-WebSocket-Key` header
       * @param {Set} protocols The subprotocols
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @throws {Error} If called more than once with the same socket
       * @private
       */
      completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable) return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error(
            "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
          );
        }
        if (this._state > RUNNING) return abortHandshake(socket, 503);
        const digest = createHash5("sha1").update(key + GUID).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${digest}`
        ];
        const ws = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate2.extensionName]) {
          const params = extensions[PerMessageDeflate2.extensionName].params;
          const value = extension2.format({
            [PerMessageDeflate2.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value}`);
          ws._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxBufferedChunks: this.options.maxBufferedChunks,
          maxFragments: this.options.maxFragments,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws);
          ws.on("close", () => {
            this.clients.delete(ws);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws, req);
      }
    };
    module.exports = WebSocketServer2;
    function addListeners(server, map) {
      for (const event of Object.keys(map)) server.on(event, map[event]);
      return function removeListeners() {
        for (const event of Object.keys(map)) {
          server.removeListener(event, map[event]);
        }
      };
    }
    function emitClose(server) {
      server._state = CLOSED;
      server.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(
        `HTTP/1.1 ${code} ${http.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message
      );
    }
    function abortHandshakeOrEmitwsClientError(server, req, socket, code, message, headers) {
      if (server.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message, headers);
      }
    }
  }
});

// src/cli.ts
import * as NodeChildProcess4 from "node:child_process";
import * as NodeOS5 from "node:os";
import * as NodePath9 from "node:path";
import * as NodeUrl2 from "node:url";

// src/auth/accessKey.ts
import * as NodeCrypto from "node:crypto";
var ACCESS_KEY_HASH_SECRET = "access_key_hash";
var SESSION_HMAC_SECRET = "proxy_session_hmac_secret";
var ACCESS_KEY_META_KV = "access_key_meta";
var ACCESS_KEY_ENV_VAR = "T3_REINS_ACCESS_KEY";
var REINS_SESSION_COOKIE_NAME = "t3_reins_session";
var SESSION_TTL_MS = 30 * 24 * 60 * 6e4;
var MAX_FAILED_ATTEMPTS = 10;
var RATE_LIMIT_WINDOW_MS = 5 * 6e4;
var AccessKeyAuthError = class extends Error {
  code;
  statusCode;
  constructor(message, code, statusCode = 400) {
    super(message);
    this.code = code;
    this.statusCode = statusCode;
  }
};
function sha256Digest(value) {
  return NodeCrypto.createHash("sha256").update(value, "utf8").digest();
}
function sha256Hex(value) {
  return NodeCrypto.createHash("sha256").update(value, "utf8").digest("hex");
}
function generateAccessKey() {
  return `t3_ak_${NodeCrypto.randomBytes(24).toString("hex")}`;
}
function constantTimeHexMatch(candidatePlain, expectedHex) {
  if (!/^[0-9a-f]{64}$/i.test(expectedHex)) {
    return false;
  }
  const left = sha256Digest(candidatePlain);
  const right = Buffer.from(expectedHex, "hex");
  return left.length === right.length && NodeCrypto.timingSafeEqual(left, right);
}
function parseCookieHeader(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const name = part.slice(0, idx).trim();
    const rawVal = part.slice(idx + 1).trim();
    if (!name) continue;
    try {
      out[name] = decodeURIComponent(rawVal);
    } catch {
      out[name] = rawVal;
    }
  }
  return out;
}
var AccessKeyService = class {
  store;
  failedAttempts = /* @__PURE__ */ new Map();
  constructor(store) {
    this.store = store;
  }
  readMeta() {
    const saved = this.store.getKv(ACCESS_KEY_META_KV);
    return {
      enabled: saved?.enabled ?? false,
      updatedAt: typeof saved?.updatedAt === "string" ? saved.updatedAt : null
    };
  }
  envKeyOverride() {
    const raw = process.env[ACCESS_KEY_ENV_VAR]?.trim();
    return raw && raw.length > 0 ? raw : null;
  }
  ensureHmacSecret() {
    const existing = this.store.secrets.get(SESSION_HMAC_SECRET);
    if (existing) return existing;
    const created = NodeCrypto.randomBytes(32).toString("hex");
    this.store.secrets.set(SESSION_HMAC_SECRET, created);
    return created;
  }
  getStatus() {
    const meta = this.readMeta();
    const storedHash = this.store.secrets.get(ACCESS_KEY_HASH_SECRET);
    const envOverrideActive = this.envKeyOverride() !== null;
    const configured = envOverrideActive || storedHash !== null;
    return {
      enabled: (envOverrideActive || meta.enabled) && configured,
      configured,
      envOverrideActive,
      updatedAt: meta.updatedAt
    };
  }
  isLoginEnabled() {
    return this.getStatus().enabled;
  }
  configure(input) {
    const prevMeta = this.readMeta();
    let generatedKey = null;
    let updatedAt = prevMeta.updatedAt;
    let enabled = input.enabled ?? prevMeta.enabled;
    const nowIso = (/* @__PURE__ */ new Date()).toISOString();
    if (input.clear) {
      this.store.secrets.remove(ACCESS_KEY_HASH_SECRET);
      enabled = false;
      updatedAt = nowIso;
    } else if (input.generate) {
      generatedKey = generateAccessKey();
      this.store.secrets.set(ACCESS_KEY_HASH_SECRET, sha256Hex(generatedKey));
      enabled = input.enabled ?? true;
      updatedAt = nowIso;
    } else if (typeof input.customKey === "string") {
      const trimmed = input.customKey.trim();
      if (trimmed.length < 8) {
        throw new AccessKeyAuthError("\u8BBF\u95EE\u5BC6\u94A5\u957F\u5EA6\u81F3\u5C11\u9700\u8981 8 \u4F4D\u5B57\u7B26\u3002", "invalid_access_key", 400);
      }
      this.store.secrets.set(ACCESS_KEY_HASH_SECRET, sha256Hex(trimmed));
      enabled = input.enabled ?? true;
      updatedAt = nowIso;
    }
    this.store.setKv(ACCESS_KEY_META_KV, { enabled, updatedAt });
    return {
      status: this.getStatus(),
      generatedKey
    };
  }
  issueSessionToken(ttlMs = SESSION_TTL_MS) {
    const expiresAt = Date.now() + ttlMs;
    const nonce = NodeCrypto.randomBytes(12).toString("hex");
    const payload = `${expiresAt}.${nonce}`;
    const sig = NodeCrypto.createHmac("sha256", this.ensureHmacSecret()).update(payload, "utf8").digest("hex");
    return { token: `${payload}.${sig}`, expiresAt };
  }
  verifySessionToken(token) {
    if (!token || typeof token !== "string") return false;
    const parts = token.split(".");
    if (parts.length !== 3) return false;
    const [expStr, nonce, sigHex] = parts;
    if (!expStr || !nonce || !sigHex || !/^[0-9a-f]{64}$/i.test(sigHex)) return false;
    const expiresAt = Number(expStr);
    if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) return false;
    const secret = this.store.secrets.get(SESSION_HMAC_SECRET);
    if (!secret) return false;
    const expected = NodeCrypto.createHmac("sha256", secret).update(`${expStr}.${nonce}`, "utf8").digest();
    const actual = Buffer.from(sigHex, "hex");
    return expected.length === actual.length && NodeCrypto.timingSafeEqual(expected, actual);
  }
  verifyAndIssueSession(candidateKey, clientIp = "unknown") {
    const now = Date.now();
    const entry = this.failedAttempts.get(clientIp);
    if (entry && now - entry.windowStart < RATE_LIMIT_WINDOW_MS && entry.count >= MAX_FAILED_ATTEMPTS) {
      throw new AccessKeyAuthError(
        "\u5931\u8D25\u5C1D\u8BD5\u6B21\u6570\u8FC7\u591A\uFF0C\u8BF7 5 \u5206\u949F\u540E\u518D\u8BD5\u3002",
        "rate_limited",
        429
      );
    }
    const envKey = this.envKeyOverride();
    const meta = this.readMeta();
    const storedHash = this.store.secrets.get(ACCESS_KEY_HASH_SECRET);
    const enabled = envKey !== null || meta.enabled && storedHash !== null;
    if (!enabled) {
      throw new AccessKeyAuthError("\u8BBF\u95EE\u5BC6\u94A5\u5C1A\u672A\u542F\u7528\u3002", "disabled", 403);
    }
    const candidate = candidateKey.trim();
    const matched = candidate.length > 0 && (envKey !== null ? constantTimeHexMatch(candidate, sha256Hex(envKey)) : storedHash !== null && constantTimeHexMatch(candidate, storedHash));
    if (!matched) {
      const existing = this.failedAttempts.get(clientIp);
      if (!existing || now - existing.windowStart >= RATE_LIMIT_WINDOW_MS) {
        this.failedAttempts.set(clientIp, { count: 1, windowStart: now });
      } else {
        this.failedAttempts.set(clientIp, {
          count: existing.count + 1,
          windowStart: existing.windowStart
        });
      }
      throw new AccessKeyAuthError("\u8BBF\u95EE\u5BC6\u94A5\u65E0\u6548\uFF0C\u8BF7\u68C0\u67E5\u540E\u91CD\u8BD5\u3002", "invalid_credential", 401);
    }
    this.failedAttempts.delete(clientIp);
    const issued = this.issueSessionToken();
    return {
      cookieName: REINS_SESSION_COOKIE_NAME,
      token: issued.token,
      expiresAt: issued.expiresAt
    };
  }
};

// src/entries/service.ts
import * as NodeCrypto5 from "node:crypto";

// src/entries/feishu/adapter.ts
import * as NodeCrypto3 from "node:crypto";

// src/entries/schemas.ts
import * as NodeCrypto2 from "node:crypto";
var ENTRY_SECRET_MASK = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022";
var ENTRY_SCHEMAS = [
  {
    name: "feishu",
    label: "\u98DE\u4E66 / Lark \u673A\u5668\u4EBA",
    description: "\u652F\u6301\u98DE\u4E66\u5B98\u65B9 WebSocket \u957F\u8FDE\u63A5\uFF08\u96F6\u516C\u7F51 IP \u4E5F\u80FD\u6536\u53D1\u6D88\u606F\uFF09\u6216 Webhook \u56DE\u8C03\u6A21\u5F0F\uFF0C\u81EA\u5E26 Card 2.0 \u6D41\u5F0F\u8F93\u51FA\u3001HITL \u5BA1\u6279\u4E0E\u591A\u9898\u8868\u5355\u3001\u9879\u76EE\u4E13\u5C5E\u7FA4\u3001\u8DE8\u5F15\u64CE Auto-Review \u4E0E\u4E91\u6587\u6863/\u8868\u683C\u5BFC\u51FA\u3002",
    supportsWs: true,
    fields: [
      {
        name: "channel_mode",
        label: "\u901A\u4FE1\u6A21\u5F0F (Channel Mode)",
        type: "select",
        required: true,
        default: "websocket",
        options: ["websocket", "webhook"],
        help: "\u63A8\u8350 websocket \u957F\u8FDE\u63A5\u6A21\u5F0F\uFF08\u65E0\u9700\u516C\u7F51 IP\uFF09\uFF1Bwebhook \u6A21\u5F0F\u56DE\u8C03\u5730\u5740\u4E3A /api/hooks/feishu/:id\u3002"
      },
      {
        name: "app_id",
        label: "App ID",
        type: "text",
        placeholder: "cli_xxxxxxxxxx",
        help: "\u98DE\u4E66\u5F00\u653E\u5E73\u53F0\u300C\u51ED\u8BC1\u4E0E\u57FA\u7840\u4FE1\u606F\u300D\u4E2D\u7684 App ID\u3002"
      },
      {
        name: "app_secret",
        label: "App Secret",
        type: "password",
        secret: true,
        help: "\u98DE\u4E66\u5F00\u653E\u5E73\u53F0 App Secret\uFF08\u4FDD\u5B58\u540E\u8131\u654F\u5B58\u50A8\uFF0C\u7EDD\u4E0D\u56DE\u4F20\u660E\u6587\uFF09\u3002"
      },
      {
        name: "verification_token",
        label: "Verification Token",
        type: "password",
        secret: true,
        help: "\u4EC5\u5728 Webhook \u4E8B\u4EF6\u56DE\u8C03\u6A21\u5F0F\u4E0B\u7528\u4E8E\u6821\u9A8C\u98DE\u4E66\u8BF7\u6C42\u7B7E\u540D\u3002"
      },
      {
        name: "allowed_chats",
        label: "\u5141\u8BB8\u7684\u7FA4/\u4F1A\u8BDD ID (\u53EF\u9009)",
        type: "text",
        placeholder: "oc_xxx,oc_yyy (\u7559\u7A7A\u5141\u8BB8\u79C1\u804A / @\u673A\u5668\u4EBA / \u9879\u76EE\u4E13\u5C5E\u7FA4)",
        help: "\u9017\u53F7\u5206\u9694\u7684 Feishu chat_id \u767D\u540D\u5355\uFF1B\u7559\u7A7A\u5219\u5141\u8BB8\u4E3B\u4EBA\u79C1\u804A\u3001\u7FA4\u5185 @ \u63D0\u53CA\u548C\u4E13\u5C5E\u9879\u76EE\u7FA4\u3002"
      },
      {
        name: "living_doc_token",
        label: "Live \u6C47\u62A5\u4E91\u6587\u6863 Token (\u53EF\u9009)",
        type: "text",
        placeholder: "doxcn...",
        help: "\u586B\u5199\u98DE\u4E66 Docx Token \u540E\uFF0C\u6BCF\u6B21\u4EFB\u52A1\u5B8C\u6210\u4F1A\u81EA\u52A8\u5411\u8BE5\u4E91\u6587\u6863\u8FFD\u52A0\u7ED3\u679C\u6458\u8981\u3002"
      },
      {
        name: "runs_per_hour",
        label: "\u6BCF\u5C0F\u65F6\u6700\u5927\u89E6\u53D1\u6B21\u6570",
        type: "number",
        default: 20,
        min: 1,
        max: 120
      }
    ]
  },
  {
    name: "webhook",
    label: "\u901A\u7528 Webhook (CI / \u76D1\u63A7\u544A\u8B66)",
    description: "\u901A\u8FC7 Bearer \u9274\u6743\u7684 HTTPS Webhook \u4ECE CI/CD\u3001GitHub Actions\u3001Sentry \u6216\u81EA\u5B9A\u4E49\u811A\u672C\u89E6\u53D1 T3 Code \u81EA\u52A8\u6392\u67E5\u4E0E\u6267\u884C\u3002",
    supportsWs: false,
    fields: [
      {
        name: "instruction_template",
        label: "\u63D0\u793A\u8BCD\u6A21\u677F (Instruction Template)",
        type: "textarea",
        required: true,
        default: "\u8BF7\u5206\u6790\u5165\u7AD9 Webhook \u8D1F\u8F7D\u5E76\u603B\u7ED3\u6839\u56E0\u53CA\u5EFA\u8BAE\u7684\u540E\u7EED\u4FEE\u590D\u6B65\u9AA4\u3002",
        help: "\u652F\u6301 {{event}}\u3001{{title}}\u3001{{source}} \u5360\u4F4D\u7B26\uFF1B\u539F\u59CB\u8D1F\u8F7D\u4F1A\u88AB\u9694\u79BB\u5728 <EXTERNAL_MATERIALS> \u4E2D\u3002"
      },
      {
        name: "callback_url",
        label: "\u56DE\u8C03\u901A\u77E5 URL (\u53EF\u9009)",
        type: "text",
        placeholder: "https://hooks.example.com/...",
        help: "\u4EFB\u52A1\u53D7\u7406\u6216\u5B8C\u6210\u65F6\u56DE\u8C03\u901A\u77E5\u7684\u5916\u90E8 URL\u3002"
      },
      {
        name: "autonomy",
        label: "\u81EA\u6CBB\u7EA7\u522B (Autonomy)",
        type: "select",
        default: "analyze",
        options: ["analyze", "hitl", "auto"]
      },
      {
        name: "runs_per_hour",
        label: "\u6BCF\u5C0F\u65F6\u6700\u5927\u89E6\u53D1\u6B21\u6570",
        type: "number",
        default: 10,
        min: 1,
        max: 60
      }
    ]
  },
  {
    name: "telegram",
    label: "Telegram Bot\uFF08\u6269\u5C55\u69FD\u4F4D\uFF09",
    description: "Telegram Bot Webhook \u89E6\u53D1\u5668\u6269\u5C55\u69FD\u4F4D\u3002",
    supportsWs: false,
    fields: [
      {
        name: "bot_token",
        label: "Bot Token",
        type: "password",
        secret: true,
        required: true
      },
      {
        name: "allowed_chat_ids",
        label: "Allowed Chat IDs",
        type: "text",
        placeholder: "123456789"
      },
      {
        name: "runs_per_hour",
        label: "Runs Per Hour Limit",
        type: "number",
        default: 20,
        min: 1,
        max: 120
      }
    ]
  },
  {
    name: "slack",
    label: "Slack App\uFF08\u6269\u5C55\u69FD\u4F4D\uFF09",
    description: "Slack Events API \u89E6\u53D1\u5668\u6269\u5C55\u69FD\u4F4D\u3002",
    supportsWs: false,
    fields: [
      {
        name: "bot_token",
        label: "Bot Token",
        type: "password",
        secret: true,
        required: true
      },
      {
        name: "signing_secret",
        label: "Signing Secret",
        type: "password",
        secret: true
      },
      {
        name: "allowed_channels",
        label: "Allowed Channel IDs",
        type: "text",
        placeholder: "C01234567"
      },
      {
        name: "runs_per_hour",
        label: "Runs Per Hour Limit",
        type: "number",
        default: 20,
        min: 1,
        max: 120
      }
    ]
  }
];
function getEntrySchema(kind) {
  return ENTRY_SCHEMAS.find((item) => item.name === kind);
}
var EN_SCHEMA_TEXT = {
  feishu: {
    label: "Feishu / Lark Bot",
    description: "Connect via WebSocket persistent connection (zero public IP needed) or Webhook callbacks, with Card 2.0 streaming, HITL approvals, project rooms, and cross-harness Auto-Review.",
    fields: {
      channel_mode: {
        label: "Channel Mode",
        help: "WebSocket persistent connection is recommended (no public IP needed); Webhook callback path is /api/hooks/feishu/:id."
      },
      app_id: {
        label: "App ID",
        placeholder: "cli_xxxxxxxxxx",
        help: "App ID from Feishu/Lark Open Platform -> Credentials & Basic Info."
      },
      app_secret: {
        label: "App Secret",
        help: "Stored redacted locally and never returned in plaintext."
      },
      verification_token: {
        label: "Verification Token",
        help: "Only used to verify signatures in Webhook callback mode."
      },
      allowed_chats: {
        label: "Allowed Chat IDs (Optional)",
        placeholder: "oc_xxx,oc_yyy (leave empty for DMs, @mentions & project rooms)",
        help: "Comma-separated Feishu chat_id allowlist."
      },
      living_doc_token: {
        label: "Living Report Doc Token (Optional)",
        placeholder: "doxcn...",
        help: "Append task summaries automatically to a Feishu Docx after completion."
      },
      runs_per_hour: { label: "Max Runs Per Hour" }
    }
  },
  webhook: {
    label: "Generic Webhook (CI / Alerts)",
    description: "Trigger autonomous T3 Code triage and fixes via Bearer-authenticated HTTPS Webhooks from GitHub Actions, CI/CD, Sentry, or custom scripts.",
    fields: {
      instruction_template: {
        label: "Instruction Template",
        default: "Analyze the incoming webhook payload, identify the root cause, and propose minimal remediation steps.",
        help: "Supports {{event}}, {{title}}, and {{source}} placeholders; raw payloads are isolated inside <EXTERNAL_MATERIALS>."
      },
      callback_url: {
        label: "Callback URL (Optional)",
        placeholder: "https://hooks.example.com/...",
        help: "External URL notified when a triggered run starts or completes."
      },
      autonomy: { label: "Autonomy Level" },
      runs_per_hour: { label: "Max Runs Per Hour" }
    }
  },
  telegram: {
    label: "Telegram Bot (Extension Slot)",
    description: "Telegram Bot Webhook trigger extension slot.",
    fields: {
      bot_token: { label: "Bot Token" },
      allowed_chat_ids: { label: "Allowed Chat IDs", placeholder: "123456789" },
      runs_per_hour: { label: "Max Runs Per Hour" }
    }
  },
  slack: {
    label: "Slack App (Extension Slot)",
    description: "Slack Events API trigger extension slot.",
    fields: {
      bot_token: { label: "Bot Token" },
      signing_secret: { label: "Signing Secret" },
      allowed_channels: { label: "Allowed Channel IDs", placeholder: "C01234567" },
      runs_per_hour: { label: "Max Runs Per Hour" }
    }
  }
};
function listLocalizedSchemas(lang = "zh") {
  if (lang !== "en") return ENTRY_SCHEMAS;
  return ENTRY_SCHEMAS.map((schema) => {
    const tr = EN_SCHEMA_TEXT[schema.name];
    if (!tr) return schema;
    return {
      ...schema,
      label: tr.label,
      description: tr.description,
      fields: schema.fields.map((field) => {
        const fTr = tr.fields[field.name];
        if (!fTr) return field;
        return {
          ...field,
          label: fTr.label,
          ...fTr.placeholder !== void 0 ? { placeholder: fTr.placeholder } : {},
          ...fTr.help !== void 0 ? { help: fTr.help } : {},
          ...fTr.default !== void 0 ? { default: fTr.default } : {}
        };
      })
    };
  });
}
function applySchemaDefaults(kind, rawConfig) {
  const schema = getEntrySchema(kind);
  const out = { ...rawConfig };
  if (!schema) return out;
  for (const field of schema.fields) {
    if (out[field.name] === void 0 && field.default !== void 0) {
      out[field.name] = field.default;
    }
  }
  return out;
}
function mergeConfigPreservingSecrets(kind, existing, patch) {
  const schema = getEntrySchema(kind);
  const secretFields = new Set((schema?.fields ?? []).filter((f) => f.secret).map((f) => f.name));
  const next = { ...existing };
  for (const [key, value] of Object.entries(patch)) {
    if (secretFields.has(key) && value === ENTRY_SECRET_MASK) {
      continue;
    }
    next[key] = value;
  }
  return next;
}
function redactEntryConnection(conn) {
  const schema = getEntrySchema(conn.kind);
  const secretFields = new Set((schema?.fields ?? []).filter((f) => f.secret).map((f) => f.name));
  const redactedConfig = {};
  for (const [key, value] of Object.entries(conn.config)) {
    if (secretFields.has(key) && typeof value === "string" && value.length > 0) {
      redactedConfig[key] = ENTRY_SECRET_MASK;
    } else {
      redactedConfig[key] = value;
    }
  }
  return {
    id: conn.id,
    kind: conn.kind,
    name: conn.name,
    enabled: conn.enabled,
    projectId: conn.projectId,
    providerInstanceId: conn.providerInstanceId,
    model: conn.model,
    config: redactedConfig,
    hasSecret: conn.hasSecret,
    webhookUrl: conn.webhookUrl,
    runsPerHour: conn.runsPerHour,
    ...conn.runtimeStatus !== void 0 ? { runtimeStatus: conn.runtimeStatus } : {},
    createdAt: conn.createdAt,
    updatedAt: conn.updatedAt
  };
}
function sha256Hex2(value) {
  return NodeCrypto2.createHash("sha256").update(value, "utf8").digest("hex");
}
function constantTimeEqualStrings(a, b) {
  const left = sha256Hex2(a);
  const right = sha256Hex2(b);
  return NodeCrypto2.timingSafeEqual(Buffer.from(left, "hex"), Buffer.from(right, "hex"));
}
function constantTimeMatchSecretHash(plain, expectedHashHex) {
  if (!/^[0-9a-f]{64}$/i.test(expectedHashHex)) return false;
  const candidate = NodeCrypto2.createHash("sha256").update(plain, "utf8").digest();
  const expected = Buffer.from(expectedHashHex, "hex");
  return candidate.length === expected.length && NodeCrypto2.timingSafeEqual(candidate, expected);
}

// src/entries/feishu/api.ts
import * as NodePath from "node:path";
var FEISHU_OPEN_API = "https://open.feishu.cn/open-apis";
var MAX_RESOURCE_BYTES = 20 * 1024 * 1024;
var FeishuApiClient = class {
  appId;
  appSecret;
  cachedToken = "";
  tokenExpiresAt = 0;
  constructor(appId, appSecret) {
    this.appId = appId;
    this.appSecret = appSecret;
  }
  async getTenantToken() {
    const now = Date.now();
    if (this.cachedToken && now < this.tokenExpiresAt) {
      return this.cachedToken;
    }
    const resp = await fetch(`${FEISHU_OPEN_API}/auth/v3/tenant_access_token/internal`, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ app_id: this.appId, app_secret: this.appSecret })
    });
    const out = await resp.json();
    if (!resp.ok || out.code !== 0 || !out.tenant_access_token) {
      throw new Error(
        `Feishu tenant_access_token error ${out.code ?? resp.status}: ${out.msg ?? ""}`
      );
    }
    const ttlSec = Math.max(60, (out.expire ?? 7200) - 120);
    this.cachedToken = out.tenant_access_token;
    this.tokenExpiresAt = now + ttlSec * 1e3;
    return this.cachedToken;
  }
  async apiJson(method, path, body, timeoutMs = 2e4) {
    const token = await this.getTenantToken();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const resp = await fetch(`${FEISHU_OPEN_API}${path}`, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          ...body !== void 0 ? { "Content-Type": "application/json; charset=utf-8" } : {}
        },
        ...body !== void 0 ? { body: JSON.stringify(body) } : {},
        signal: controller.signal
      });
      const text = await resp.text();
      let parsed = {};
      try {
        parsed = JSON.parse(text);
      } catch {
        throw new Error(`Feishu API ${path} HTTP ${resp.status}: ${text.slice(0, 240)}`);
      }
      const code = Number(parsed.code ?? 0);
      if (!resp.ok || code !== 0) {
        throw new Error(
          `Feishu API ${path} error ${code || resp.status}: ${String(parsed.msg ?? text.slice(0, 200))}`
        );
      }
      return parsed;
    } finally {
      clearTimeout(timer);
    }
  }
  async replyCard(chatId, replyToMsgId, card) {
    const content = JSON.stringify(card);
    if (replyToMsgId) {
      const res2 = await this.apiJson(
        "POST",
        `/im/v1/messages/${encodeURIComponent(replyToMsgId)}/reply`,
        { msg_type: "interactive", content }
      );
      return res2.data?.message_id ?? "";
    }
    const res = await this.apiJson(
      "POST",
      "/im/v1/messages?receive_id_type=chat_id",
      { receive_id: chatId, msg_type: "interactive", content }
    );
    return res.data?.message_id ?? "";
  }
  async patchCard(messageId, card) {
    if (!messageId) return;
    await this.apiJson("PATCH", `/im/v1/messages/${encodeURIComponent(messageId)}`, {
      content: JSON.stringify(card)
    });
  }
  async listChatMessages(chatId, startTimeSec) {
    const params = new URLSearchParams({
      container_id_type: "chat",
      container_id: chatId,
      sort_type: "ByCreateTimeAsc",
      page_size: "20",
      start_time: String(Math.floor(startTimeSec))
    });
    const res = await this.apiJson(
      "GET",
      `/im/v1/messages?${params.toString()}`,
      void 0,
      25e3
    );
    return res.data?.items ?? [];
  }
  async downloadMessageResource(messageId, fileKey, type, suggestedName) {
    const token = await this.getTenantToken();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 45e3);
    try {
      const url = `${FEISHU_OPEN_API}/im/v1/messages/${encodeURIComponent(messageId)}/resources/${encodeURIComponent(fileKey)}?type=${encodeURIComponent(type)}`;
      const resp = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
        signal: controller.signal
      });
      if (!resp.ok) {
        throw new Error(`Resource download HTTP ${resp.status}`);
      }
      const arr = new Uint8Array(await resp.arrayBuffer());
      if (arr.byteLength > MAX_RESOURCE_BYTES) {
        throw new Error(`Resource exceeds 20 MiB cap (${arr.byteLength} bytes)`);
      }
      const contentType = resp.headers.get("content-type")?.split(";")[0]?.trim() || (type === "image" ? "image/png" : "application/octet-stream");
      const ext = inferExtFromMime(contentType, type === "image" ? ".png" : ".bin");
      const rawName = suggestedName?.trim() || `${type}-${fileKey.slice(-8)}${ext}`;
      const fileName = NodePath.extname(rawName) ? rawName : `${rawName}${ext}`;
      return {
        bytes: arr,
        mimeType: contentType,
        fileName
      };
    } finally {
      clearTimeout(timer);
    }
  }
  async getChatStatus(chatId) {
    try {
      const res = await this.apiJson(
        "GET",
        `/im/v1/chats/${encodeURIComponent(chatId)}`
      );
      const dissolved = res.data?.dissolved === true || res.data?.chat_status === "dissolved";
      return { active: !dissolved };
    } catch {
      return { active: false };
    }
  }
  async createProjectGroup(name, openId) {
    const body = {
      name,
      chat_mode: "group",
      chat_type: "private",
      ...openId ? { user_id_list: [openId] } : {}
    };
    const res = await this.apiJson(
      "POST",
      "/im/v1/chats?user_id_type=open_id&set_bot_manager=true",
      body
    );
    const chatId = res.data?.chat_id ?? "";
    if (!chatId) {
      throw new Error("Feishu create chat returned empty chat_id");
    }
    if (openId) {
      await this.apiJson(
        "POST",
        `/im/v1/chats/${encodeURIComponent(chatId)}/members?member_id_type=open_id`,
        { id_list: [openId] }
      ).catch(() => void 0);
    }
    return chatId;
  }
  async uploadAndSendFile(chatId, fileName, bytes) {
    const token = await this.getTenantToken();
    const ext = NodePath.extname(fileName).toLowerCase();
    const fileType = ext === ".xls" || ext === ".xlsx" || ext === ".csv" ? "xls" : ext === ".doc" || ext === ".docx" ? "doc" : ext === ".pdf" ? "pdf" : "stream";
    const form = new FormData();
    form.set("file_type", fileType);
    form.set("file_name", fileName);
    form.set(
      "file",
      new Blob([
        bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)
      ]),
      fileName
    );
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 45e3);
    let fileKey = "";
    try {
      const resp = await fetch(`${FEISHU_OPEN_API}/im/v1/files`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: form,
        signal: controller.signal
      });
      const parsed = await resp.json();
      if (!resp.ok || parsed.code !== 0 || !parsed.data?.file_key) {
        throw new Error(
          `Feishu im/v1/files error ${parsed.code ?? resp.status}: ${parsed.msg ?? ""}`
        );
      }
      fileKey = parsed.data.file_key;
    } finally {
      clearTimeout(timer);
    }
    const msgRes = await this.apiJson(
      "POST",
      "/im/v1/messages?receive_id_type=chat_id",
      {
        receive_id: chatId,
        msg_type: "file",
        content: JSON.stringify({ file_key: fileKey })
      }
    );
    return msgRes.data?.message_id ?? "";
  }
};
function inferExtFromMime(mime, fallback) {
  const lower = mime.toLowerCase();
  if (lower.includes("png")) return ".png";
  if (lower.includes("jpeg") || lower.includes("jpg")) return ".jpg";
  if (lower.includes("webp")) return ".webp";
  if (lower.includes("gif")) return ".gif";
  if (lower.includes("pdf")) return ".pdf";
  if (lower.includes("json")) return ".json";
  if (lower.includes("text/plain")) return ".txt";
  return fallback;
}

// src/entries/feishu/autoReview.ts
import * as NodeChildProcess from "node:child_process";
function defaultReviewerFor(writerProvider, availableProviders) {
  const lower = writerProvider.toLowerCase();
  const preferred = lower.includes("codex") ? "claudeAgent" : "codex";
  if (!availableProviders || availableProviders.length === 0) {
    return preferred;
  }
  const enabled = availableProviders.filter((p) => p.enabled && p.installed);
  const foundPreferred = enabled.find(
    (p) => p.instanceId.toLowerCase() === preferred.toLowerCase() || p.driver.toLowerCase() === preferred.toLowerCase()
  );
  if (foundPreferred) return foundPreferred.instanceId;
  const alternative = enabled.find(
    (p) => p.instanceId.toLowerCase() !== lower && p.driver.toLowerCase() !== lower
  );
  return alternative?.instanceId ?? enabled[0]?.instanceId ?? preferred;
}
function captureGitHandoffSummary(workspaceRoot) {
  try {
    const branch = NodeChildProcess.execFileSync("git", ["rev-parse", "--abbrev-ref", "HEAD"], {
      cwd: workspaceRoot,
      encoding: "utf8",
      timeout: 4e3
    }).trim();
    const status = NodeChildProcess.execFileSync("git", ["status", "--short"], {
      cwd: workspaceRoot,
      encoding: "utf8",
      timeout: 4e3
    }).trim();
    const diff = NodeChildProcess.execFileSync("git", ["diff", "HEAD"], {
      cwd: workspaceRoot,
      encoding: "utf8",
      timeout: 5e3,
      maxBuffer: 256 * 1024
    }).slice(0, 12e3);
    return [
      `Branch: ${branch || "unknown"}`,
      status ? `Status:
${status}` : "Status: clean",
      diff ? `Diff (up to 12 KiB):
\`\`\`diff
${diff}
\`\`\`` : "Diff: (none)"
    ].join("\n\n");
  } catch {
    return "(git diff unavailable)";
  }
}
function buildReviewHandoffPrompt(opts) {
  const recentMessages = opts.projection.messages.slice(-10).map((m) => `[${m.role.toUpperCase()}]: ${m.text.slice(0, 1500)}`).join("\n\n");
  const gitSummary = captureGitHandoffSummary(opts.workspaceRoot);
  return [
    "<HANDOFF_CONTEXT>",
    `Origin Provider: ${opts.writerProvider}`,
    `Origin Thread: ${opts.projection.thread.id}`,
    `Title: ${opts.projection.thread.title}`,
    "",
    "Recent Conversation:",
    recentMessages || "(no messages)",
    "",
    gitSummary,
    "</HANDOFF_CONTEXT>",
    "",
    "You are performing a strict READ-ONLY code review of the work above. Do NOT edit files.",
    "Respond using this exact markdown structure:",
    "### Verdict",
    "`PASS` or `CHANGES_REQUESTED`",
    "",
    "### Findings",
    "- `[P1]`/`[P2]`/`[P3]` with `file:line` and concrete explanation (or `None` if clean).",
    "",
    "### Verification",
    "- What checks/tests were observed or should be run."
  ].join("\n");
}
function buildReviewFixPrompt(reviewOutput, reviewerProvider) {
  return [
    `<CROSS_HARNESS_REVIEW_FEEDBACK reviewer="${reviewerProvider}">`,
    reviewOutput.trim(),
    "</CROSS_HARNESS_REVIEW_FEEDBACK>",
    "",
    "Please address the valid review findings above in the workspace, re-run relevant checks, and summarize the fixes."
  ].join("\n");
}

// src/entries/feishu/cardV2.ts
function formatForFeishu(input) {
  return input.replace(/\r\n/g, "\n").replace(/\[([^\]]+)\]\((?:file|conversation):\/\/[^)]+\)/g, "`$1`").replace(/\n{3,}/g, "\n\n").trim();
}
function chunkMarkdownSafe(input, maxChars = 3600) {
  const formatted = formatForFeishu(input);
  if (formatted.length <= maxChars) {
    return [formatted];
  }
  const lines = formatted.split("\n");
  const chunks = [];
  let current = [];
  let currentLen = 0;
  let openFence = null;
  const flush = () => {
    if (current.length === 0) return;
    let body = current.join("\n");
    if (openFence !== null) {
      body += "\n```";
    }
    chunks.push(body);
    current = openFence !== null ? [openFence] : [];
    currentLen = openFence !== null ? openFence.length : 0;
  };
  for (const line of lines) {
    const trimmed = line.trim();
    const addedLen = (current.length > 0 ? 1 : 0) + line.length;
    if (currentLen + addedLen > maxChars && current.length > 0) {
      flush();
    }
    if (trimmed.startsWith("```")) {
      openFence = openFence === null ? trimmed : null;
    }
    current.push(line);
    currentLen += (current.length > 1 ? 1 : 0) + line.length;
  }
  if (current.length > 0) {
    chunks.push(current.join("\n"));
  }
  return chunks.length > 0 ? chunks : [formatted.slice(0, maxChars)];
}
function buildCardV2(opts) {
  const elements = [
    {
      tag: "markdown",
      content: formatForFeishu(opts.bodyMd) || " "
    }
  ];
  if (opts.approval) {
    const columns = opts.approval.options && opts.approval.options.length > 0 ? opts.approval.options.slice(0, 4).map((opt) => ({
      tag: "column",
      width: "auto",
      elements: [
        {
          tag: "button",
          text: { tag: "plain_text", content: opt.label },
          type: opt.decision === "decline" || opt.decision === "cancel" ? "danger" : opt.decision === "accept" ? "primary" : "default",
          size: "medium",
          behaviors: [
            {
              type: "callback",
              value: {
                action: "reins_approve",
                approval_id: opts.approval.approvalId,
                decision: opt.decision,
                approved: opt.decision !== "decline" && opt.decision !== "cancel"
              }
            }
          ]
        }
      ]
    })) : [
      {
        tag: "column",
        width: "auto",
        elements: [
          {
            tag: "button",
            text: { tag: "plain_text", content: "Approve Tool" },
            type: "primary",
            size: "medium",
            behaviors: [
              {
                type: "callback",
                value: {
                  action: "reins_approve",
                  approval_id: opts.approval.approvalId,
                  decision: "accept",
                  approved: true
                }
              }
            ]
          }
        ]
      },
      {
        tag: "column",
        width: "auto",
        elements: [
          {
            tag: "button",
            text: { tag: "plain_text", content: "Allow Session" },
            type: "default",
            size: "medium",
            behaviors: [
              {
                type: "callback",
                value: {
                  action: "reins_approve",
                  approval_id: opts.approval.approvalId,
                  decision: "acceptForSession",
                  approved: true
                }
              }
            ]
          }
        ]
      },
      {
        tag: "column",
        width: "auto",
        elements: [
          {
            tag: "button",
            text: { tag: "plain_text", content: "Deny" },
            type: "danger",
            size: "medium",
            behaviors: [
              {
                type: "callback",
                value: {
                  action: "reins_approve",
                  approval_id: opts.approval.approvalId,
                  decision: "decline",
                  approved: false
                }
              }
            ]
          }
        ]
      }
    ];
    elements.push({
      tag: "column_set",
      flex_mode: "none",
      horizontal_spacing: "8px",
      columns
    });
  }
  if (opts.buttons && opts.buttons.length > 0) {
    for (let i = 0; i < opts.buttons.length; i += 2) {
      const pair = opts.buttons.slice(i, i + 2);
      elements.push({
        tag: "column_set",
        flex_mode: "none",
        horizontal_spacing: "8px",
        columns: pair.map((btn) => ({
          tag: "column",
          width: "weighted",
          weight: 1,
          elements: [
            {
              tag: "button",
              text: { tag: "plain_text", content: btn.label },
              type: btn.type ?? "default",
              size: "medium",
              width: "fill",
              behaviors: btn.url ? [
                {
                  type: "open_url",
                  default_url: btn.url,
                  pc_url: "",
                  ios_url: "",
                  android_url: ""
                }
              ] : [
                {
                  type: "callback",
                  value: btn.value ?? {}
                }
              ]
            }
          ]
        }))
      });
    }
  }
  if (opts.footer) {
    elements.push({ tag: "hr" });
    elements.push({
      tag: "markdown",
      text_size: "notation",
      content: opts.footer
    });
  }
  return {
    schema: "2.0",
    config: {
      wide_screen_mode: true,
      update_multi: true
    },
    header: {
      title: { tag: "plain_text", content: opts.title },
      ...opts.subtitle ? { subtitle: { tag: "plain_text", content: opts.subtitle } } : {},
      template: opts.color ?? "blue"
    },
    body: {
      direction: "vertical",
      padding: "12px 12px 12px 12px",
      elements
    }
  };
}
function shortLabel(text, maxLen = 20) {
  const trimmed = text.trim();
  if (trimmed.length <= maxLen) return trimmed;
  return `${trimmed.slice(0, Math.max(1, maxLen - 1))}\u2026`;
}
function buildQuestionCard(state, resolved = false) {
  if (resolved) {
    const lines2 = state.questions.map((q, idx) => {
      const ans = state.answers[q.id];
      const text = Array.isArray(ans) ? ans.join(", ") : String(ans ?? "");
      return `\u2705 **Q${idx + 1} \xB7 ${q.header}**: ${text}`;
    });
    return buildCardV2({
      title: "\u5DF2\u63D0\u4EA4\u56DE\u7B54 \xB7 Answers Submitted",
      subtitle: `${state.questions.length} question(s) answered`,
      bodyMd: lines2.join("\n"),
      color: "green"
    });
  }
  const lines = [];
  let currentIdx = -1;
  for (let i = 0; i < state.questions.length; i += 1) {
    const q = state.questions[i];
    if (state.answers[q.id] !== void 0) {
      const ans = state.answers[q.id];
      const text = Array.isArray(ans) ? ans.join(", ") : String(ans ?? "");
      lines.push(`\u2705 **Q${i + 1} \xB7 ${q.header}**: ${text}`);
    } else if (currentIdx === -1) {
      currentIdx = i;
    }
  }
  if (currentIdx === -1) {
    currentIdx = Math.max(0, state.questions.length - 1);
  }
  const current = state.questions[currentIdx];
  if (lines.length > 0) lines.push("");
  lines.push(`**Q${currentIdx + 1}/${state.questions.length} \xB7 ${current.header}**`);
  lines.push(current.question);
  lines.push("");
  const buttons = [];
  const selectedSet = new Set(state.multiDrafts[currentIdx] ?? []);
  current.options.slice(0, 8).forEach((opt, optIdx) => {
    const isMulti = Boolean(current.multiSelect);
    const checked = selectedSet.has(optIdx);
    const prefix = isMulti ? checked ? "[\u2713] " : "[ ] " : `#${optIdx + 1} `;
    lines.push(`- **#${optIdx + 1} ${opt.label}**${opt.description ? `: ${opt.description}` : ""}`);
    buttons.push({
      label: shortLabel(`${prefix}${opt.label}`, 22),
      type: checked ? "primary" : "default",
      value: {
        action: "reins_answer_question",
        chat_id: state.chatId,
        approval_id: state.approvalId,
        q_index: currentIdx,
        opt_index: optIdx
      }
    });
  });
  if (current.multiSelect) {
    buttons.push({
      label: "\u786E\u8BA4\u63D0\u4EA4\u672C\u9898",
      type: "primary",
      value: {
        action: "reins_answer_question",
        chat_id: state.chatId,
        approval_id: state.approvalId,
        q_index: currentIdx,
        submit_multi: true
      }
    });
  }
  if (state.questions.length > 1) {
    buttons.push({
      label: "\u5168\u90E8\u91C7\u7528\u63A8\u8350\u9879",
      type: "default",
      value: {
        action: "reins_answer_question",
        chat_id: state.chatId,
        approval_id: state.approvalId,
        use_recommended: true
      }
    });
  }
  lines.push("");
  lines.push("\u{1F4A1} \u53EF\u76F4\u63A5\u70B9\u51FB\u6309\u94AE\uFF0C\u6216\u56DE\u590D\u7F16\u53F7 `1`/`2` \u6216\u81EA\u7531\u6587\u672C\u4F5C\u7B54\u3002");
  return buildCardV2({
    title: `\u9700\u8981\u786E\u8BA4 \xB7 Question ${currentIdx + 1}/${state.questions.length}`,
    subtitle: current.header,
    bodyMd: lines.join("\n"),
    color: "orange",
    buttons
  });
}
function buildCallbackResult(toastType, toastContent, card) {
  const obj = {
    toast: { type: toastType, content: toastContent },
    ...card ? { card: { type: "raw", data: card } } : {}
  };
  return new TextEncoder().encode(JSON.stringify(obj));
}

// src/entries/feishu/delivery.ts
import * as NodeFS from "node:fs";
import * as NodePath2 from "node:path";

// src/entries/feishu/docs.ts
var SCOPE_ERROR_CODES = ["99991672", "99991668", "99991669", "99991401", "1061004", "1770032"];
function isScopeError(error) {
  const msg = error instanceof Error ? error.message : String(error ?? "");
  const lower = msg.toLowerCase();
  if (lower.includes("permission") || lower.includes("scope") || lower.includes("forbidden")) {
    return true;
  }
  return SCOPE_ERROR_CODES.some((code) => msg.includes(code));
}
function truncateRunes(input, maxRunes) {
  const arr = Array.from(input);
  return arr.length <= maxRunes ? input : arr.slice(0, maxRunes).join("");
}
function chunkRunes(input, maxRunes) {
  const arr = Array.from(input);
  if (arr.length <= maxRunes) return [input];
  const out = [];
  for (let i = 0; i < arr.length; i += maxRunes) {
    out.push(arr.slice(i, i + maxRunes).join(""));
  }
  return out;
}
function parseInlineDocxElements(line) {
  const elements = [];
  const tokenRe = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)]+\))/g;
  let lastIdx = 0;
  let match;
  const pushText = (content, style2) => {
    if (!content) return;
    for (const part of chunkRunes(content, 1800)) {
      elements.push({
        text_run: {
          content: part,
          ...style2 ? { text_element_style: style2 } : {}
        }
      });
    }
  };
  while ((match = tokenRe.exec(line)) !== null) {
    if (match.index > lastIdx) {
      pushText(line.slice(lastIdx, match.index));
    }
    const tok = match[0];
    if (tok.startsWith("**") && tok.endsWith("**")) {
      pushText(tok.slice(2, -2), { bold: true });
    } else if (tok.startsWith("`") && tok.endsWith("`")) {
      pushText(tok.slice(1, -1), { inline_code: true });
    } else {
      const linkMatch = /^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/.exec(tok);
      if (linkMatch) {
        pushText(linkMatch[1], { link: { url: encodeURIComponent(linkMatch[2]) } });
      } else {
        pushText(tok);
      }
    }
    lastIdx = match.index + tok.length;
  }
  if (lastIdx < line.length) {
    pushText(line.slice(lastIdx));
  }
  if (elements.length === 0) {
    elements.push({ text_run: { content: " " } });
  }
  return elements;
}
function splitPipeRow(line) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
}
function isTableSeparator(line) {
  const trimmed = line.trim();
  return /^\|?[\s:-]+(?:\|[\s:-]+)+\|?$/.test(trimmed);
}
function markdownToDocxBlocks(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed) {
      i += 1;
      continue;
    }
    if (trimmed.startsWith("```")) {
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      const codeContent = codeLines.join("\n") || " ";
      for (const chunk of chunkRunes(codeContent, 1800)) {
        blocks.push({
          block_type: 14,
          code: {
            style: { language: 1, wrap: true },
            elements: [{ text_run: { content: chunk } }]
          }
        });
      }
      continue;
    }
    if (/^(?:---|\*\*\*|___)$/.test(trimmed)) {
      blocks.push({ block_type: 22, divider: {} });
      i += 1;
      continue;
    }
    const headingMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const blockType = level + 2;
      const key = `heading${level}`;
      blocks.push({
        block_type: blockType,
        [key]: { elements: parseInlineDocxElements(headingMatch[2]) }
      });
      i += 1;
      continue;
    }
    if (trimmed.includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitPipeRow(trimmed);
      blocks.push({
        block_type: 2,
        text: {
          elements: [
            { text_run: { content: headers.join(" | "), text_element_style: { bold: true } } }
          ]
        }
      });
      i += 2;
      while (i < lines.length && lines[i].trim().includes("|")) {
        const vals = splitPipeRow(lines[i]);
        const summary = headers.map((h, idx) => `**${h || `Col ${idx + 1}`}**: ${vals[idx] ?? ""}`).join(" \xB7 ");
        blocks.push({
          block_type: 12,
          bullet: { elements: parseInlineDocxElements(summary) }
        });
        i += 1;
      }
      continue;
    }
    const bulletMatch = /^(?:[-*•])\s+(.+)$/.exec(trimmed);
    if (bulletMatch) {
      blocks.push({
        block_type: 12,
        bullet: { elements: parseInlineDocxElements(bulletMatch[1]) }
      });
      i += 1;
      continue;
    }
    const orderedMatch = /^\d+[.)]\s+(.+)$/.exec(trimmed);
    if (orderedMatch) {
      blocks.push({
        block_type: 13,
        ordered: { elements: parseInlineDocxElements(orderedMatch[1]) }
      });
      i += 1;
      continue;
    }
    if (trimmed.startsWith(">")) {
      const quoteText = trimmed.replace(/^>\s?/, "");
      blocks.push({
        block_type: 2,
        text: {
          elements: [
            { text_run: { content: "\u258D ", text_element_style: { bold: true } } },
            ...parseInlineDocxElements(quoteText)
          ]
        }
      });
      i += 1;
      continue;
    }
    blocks.push({
      block_type: 2,
      text: { elements: parseInlineDocxElements(trimmed) }
    });
    i += 1;
  }
  return blocks;
}
function sheetColName(zeroBasedIndex) {
  let n = zeroBasedIndex + 1;
  let name = "";
  while (n > 0) {
    const rem = (n - 1) % 26;
    name = String.fromCharCode(65 + rem) + name;
    n = Math.floor((n - 1) / 26);
  }
  return name || "A";
}
async function grantDrivePermissions(api, token, docType, userOpenId, chatId) {
  if (userOpenId) {
    await api.apiJson(
      "POST",
      `/drive/v1/permissions/${encodeURIComponent(token)}/members?type=${docType}&need_notification=false`,
      { member_type: "openid", member_id: userOpenId, perm: "full_access" }
    ).catch(
      () => api.apiJson(
        "POST",
        `/drive/v1/permissions/${encodeURIComponent(token)}/members?type=${docType}&need_notification=false`,
        { member_type: "openid", member_id: userOpenId, perm: "edit" }
      ).catch(() => void 0)
    );
  }
  if (chatId && chatId.startsWith("oc_")) {
    await api.apiJson(
      "POST",
      `/drive/v1/permissions/${encodeURIComponent(token)}/members?type=${docType}&need_notification=false`,
      { member_type: "openchat", member_id: chatId, perm: "edit" }
    ).catch(() => void 0);
  }
  await api.apiJson("PATCH", `/drive/v1/permissions/${encodeURIComponent(token)}/public?type=${docType}`, {
    external_access_entity: "open",
    security_entity: "anyone_can_view",
    link_share_entity: "tenant_editable"
  }).catch(
    () => api.apiJson(
      "PATCH",
      `/drive/v1/permissions/${encodeURIComponent(token)}/public?type=${docType}`,
      { link_share_entity: "tenant_readable" }
    ).catch(() => void 0)
  );
}
async function resolveDriveUrl(api, token, docType, fallbackUrl) {
  try {
    const res = await api.apiJson(
      "POST",
      "/drive/v1/metas/batch_query",
      {
        request_docs: [{ doc_token: token, doc_type: docType }],
        with_url: true
      }
    );
    const resolved = res.data?.metas?.[0]?.url;
    return resolved && resolved.startsWith("http") ? resolved : fallbackUrl;
  } catch {
    return fallbackUrl;
  }
}
async function createCloudDoc(api, title, markdown, opts) {
  const safeTitle = truncateRunes(title.trim() || "T3 Code Export", 100);
  const created = await api.apiJson(
    "POST",
    "/docx/v1/documents",
    { title: safeTitle }
  );
  const docId = created.data?.document?.document_id;
  if (!docId) {
    throw new Error("Feishu docx create returned empty document_id");
  }
  const blocks = markdownToDocxBlocks(markdown);
  for (let i = 0; i < blocks.length; i += 40) {
    const batch = blocks.slice(i, i + 40);
    try {
      await api.apiJson(
        "POST",
        `/docx/v1/documents/${encodeURIComponent(docId)}/blocks/${encodeURIComponent(docId)}/children?document_revision_id=-1`,
        { index: -1, children: batch }
      );
    } catch (error) {
      if (isScopeError(error)) throw error;
    }
  }
  await grantDrivePermissions(api, docId, "docx", opts?.userOpenId, opts?.chatId);
  const url = await resolveDriveUrl(api, docId, "docx", `https://feishu.cn/docx/${docId}`);
  return { token: docId, url };
}
async function appendLivingDoc(api, docToken, title, summary) {
  const cleanToken = docToken.trim();
  if (!cleanToken) return;
  const now = /* @__PURE__ */ new Date();
  const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const bodyText = truncateRunes(
    `[${stamp}] ${title}
${truncateRunes(summary.trim(), 800)}`,
    1800
  );
  await api.apiJson(
    "POST",
    `/docx/v1/documents/${encodeURIComponent(cleanToken)}/blocks/${encodeURIComponent(cleanToken)}/children?document_revision_id=-1`,
    {
      index: -1,
      children: [
        {
          block_type: 2,
          text: { elements: [{ text_run: { content: bodyText } }] }
        }
      ]
    }
  );
}
async function createCloudSheet(api, input, opts) {
  const safeTitle = truncateRunes(input.title.trim() || "T3 Code Sheet", 100);
  const created = await api.apiJson("POST", "/sheets/v3/spreadsheets", { title: safeTitle });
  const token = created.data?.spreadsheet?.spreadsheet_token;
  if (!token) {
    throw new Error("Feishu sheets create returned empty spreadsheet_token");
  }
  const queried = await api.apiJson(
    "GET",
    `/sheets/v3/spreadsheets/${encodeURIComponent(token)}/sheets/query`
  );
  const sheetIds = (queried.data?.sheets ?? []).map((s) => s.sheet_id ?? "").filter(Boolean);
  const tabs = input.sheets.length > 0 ? input.sheets : [{ name: "Sheet1", rows: [] }];
  if (sheetIds.length > 0) {
    const requests = [
      {
        updateSheet: {
          properties: {
            sheetId: sheetIds[0],
            title: truncateRunes(tabs[0].name || "Sheet1", 40)
          }
        }
      },
      ...tabs.slice(1).map((tab, idx) => ({
        addSheet: {
          properties: {
            title: truncateRunes(tab.name || `Sheet${idx + 2}`, 40),
            index: idx + 1
          }
        }
      }))
    ];
    const batchRes = await api.apiJson("POST", `/sheets/v2/spreadsheets/${encodeURIComponent(token)}/sheets_batch_update`, {
      requests
    });
    for (const reply of batchRes.data?.replies ?? []) {
      const addedId = reply.addSheet?.properties?.sheetId;
      if (addedId) sheetIds.push(addedId);
    }
  }
  for (let t = 0; t < tabs.length && t < sheetIds.length; t += 1) {
    const sid = sheetIds[t];
    const rows = tabs[t].rows;
    if (rows.length === 0) continue;
    const maxCols = Math.max(1, ...rows.map((r) => r.length));
    if (rows.length > 180) {
      await api.apiJson("POST", `/sheets/v2/spreadsheets/${encodeURIComponent(token)}/dimension_range`, {
        dimension: {
          sheetId: sid,
          majorDimension: "ROWS",
          length: rows.length - 180 + 20
        }
      }).catch(() => void 0);
    }
    if (maxCols > 18) {
      await api.apiJson("POST", `/sheets/v2/spreadsheets/${encodeURIComponent(token)}/dimension_range`, {
        dimension: {
          sheetId: sid,
          majorDimension: "COLUMNS",
          length: maxCols - 18 + 4
        }
      }).catch(() => void 0);
    }
    const endCol = sheetColName(maxCols - 1);
    for (let start = 0; start < rows.length; start += 350) {
      const end = Math.min(rows.length, start + 350);
      const slice = rows.slice(start, end);
      await api.apiJson("PUT", `/sheets/v2/spreadsheets/${encodeURIComponent(token)}/values`, {
        valueRange: {
          range: `${sid}!A${start + 1}:${endCol}${end}`,
          values: slice
        }
      });
    }
  }
  await grantDrivePermissions(api, token, "sheet", opts?.userOpenId, opts?.chatId);
  const url = await resolveDriveUrl(
    api,
    token,
    "sheet",
    created.data?.spreadsheet?.url || `https://feishu.cn/sheets/${token}`
  );
  return { token, url };
}
function parseSheetBody(rawBody, defaultTitle) {
  const trimmed = rawBody.trim();
  const tryJson = () => {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        if (parsed.length > 0 && Array.isArray(parsed[0])) {
          return {
            title: defaultTitle,
            sheets: [
              {
                name: "Sheet1",
                rows: parsed.map((r) => r.map((c) => String(c ?? "")))
              }
            ]
          };
        }
        return {
          title: defaultTitle,
          sheets: parsed.map(
            (item, idx) => ({
              name: item.name || item.sheet || `Sheet${idx + 1}`,
              rows: (item.rows ?? []).map((r) => r.map((c) => String(c ?? "")))
            })
          )
        };
      }
      if (parsed && typeof parsed === "object") {
        const obj = parsed;
        if (Array.isArray(obj.sheets)) {
          return {
            title: defaultTitle,
            sheets: obj.sheets.map((item, idx) => ({
              name: item.name || item.sheet || `Sheet${idx + 1}`,
              rows: (item.rows ?? []).map((r) => r.map((c) => String(c ?? "")))
            }))
          };
        }
        if (Array.isArray(obj.rows)) {
          return {
            title: defaultTitle,
            sheets: [
              {
                name: "Sheet1",
                rows: obj.rows.map((r) => r.map((c) => String(c ?? "")))
              }
            ]
          };
        }
      }
    } catch {
      return null;
    }
    return null;
  };
  const jsonParsed = tryJson();
  if (jsonParsed) return jsonParsed;
  const lines = trimmed.replace(/\r\n/g, "\n").split("\n").filter((l) => l.trim().length > 0);
  if (lines.some((l) => l.includes("|"))) {
    const rows = lines.filter((l) => l.includes("|") && !isTableSeparator(l)).map((l) => splitPipeRow(l));
    if (rows.length > 0) {
      return { title: defaultTitle, sheets: [{ name: "Sheet1", rows }] };
    }
  }
  const csvRows = lines.map((line) => parseCsvLine(line));
  return {
    title: defaultTitle,
    sheets: [{ name: "Sheet1", rows: csvRows }]
  };
}
function parseCsvLine(line) {
  const cells = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      cells.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  cells.push(cur.trim());
  return cells;
}
function serializeCsvWithBom(rows) {
  const csv = rows.map(
    (r) => r.map((cell) => {
      const needsQuote = /[",\n\r]/.test(cell);
      const escaped = cell.replace(/"/g, '""');
      return needsQuote ? `"${escaped}"` : escaped;
    }).join(",")
  ).join("\n");
  return new TextEncoder().encode(`\uFEFF${csv}`);
}

// src/entries/feishu/delivery.ts
var MAX_ARTIFACT_FILE_BYTES = 12 * 1024 * 1024;
var DOC_TABLE_PROMPT_RE = /(飞书文档|云文档|飞书表格|多维表|导出.{0,8}(?:文档|表格|csv|excel|xlsx|markdown)|生成.{0,8}(?:文档|表格|报告)|feishu\s*(?:doc|sheet)|lark\s*(?:doc|sheet))/i;
function isDocOrTablePrompt(prompt) {
  return DOC_TABLE_PROMPT_RE.test(prompt);
}
function injectFeishuDeliveryPrompt(prompt) {
  if (!isDocOrTablePrompt(prompt)) return prompt;
  return `${prompt}

<OPENREINS_FEISHU_DELIVERY>
If you want the system to automatically publish a native Feishu Cloud Doc or Spreadsheet, wrap the content in:
<OPENREINS_FEISHU_DOC title="Document Title">Markdown content</OPENREINS_FEISHU_DOC>
and/or
<OPENREINS_FEISHU_SHEET title="Sheet Title">Markdown table, CSV, or JSON rows</OPENREINS_FEISHU_SHEET>
</OPENREINS_FEISHU_DELIVERY>`;
}
function extractTaggedArtifacts(output) {
  const docs = [];
  const sheets = [];
  const docRe = /<OPENREINS_FEISHU_DOC\s+title="([^"]*)">([\s\S]*?)<\/OPENREINS_FEISHU_DOC>/gi;
  let m;
  while ((m = docRe.exec(output)) !== null && docs.length < 3) {
    const markdown = (m[2] ?? "").trim();
    if (markdown) {
      docs.push({ title: (m[1] ?? "T3 Code Report").trim() || "T3 Code Report", markdown });
    }
  }
  const sheetRe = /<OPENREINS_FEISHU_SHEET\s+title="([^"]*)">([\s\S]*?)<\/OPENREINS_FEISHU_SHEET>/gi;
  while ((m = sheetRe.exec(output)) !== null && sheets.length < 3) {
    const raw = (m[2] ?? "").trim();
    if (raw) {
      const title = (m[1] ?? "T3 Code Sheet").trim() || "T3 Code Sheet";
      sheets.push(parseSheetBody(raw, title));
    }
  }
  return { docs, sheets };
}
function isWithinAllowedRoot(filePath, rootPath) {
  if (!rootPath) return false;
  const resolvedRoot = NodePath2.resolve(rootPath);
  const resolvedFile = NodePath2.resolve(filePath);
  return resolvedFile === resolvedRoot || resolvedFile.startsWith(`${resolvedRoot}${NodePath2.sep}`);
}
function extractWorkspaceFilePaths(text, workspaceRoot) {
  if (!workspaceRoot) return [];
  const candidates = /* @__PURE__ */ new Set();
  const pathRe = /(?:`([^`]+\.(?:md|csv|tsv|xlsx|docx|pdf))`|((?:\/|\.\.?\/)[^\s"'`<>]+\.(?:md|csv|tsv|xlsx|docx|pdf)))/gi;
  let match;
  while ((match = pathRe.exec(text)) !== null) {
    const raw = (match[1] ?? match[2] ?? "").trim();
    if (!raw) continue;
    const resolved = NodePath2.isAbsolute(raw) ? NodePath2.resolve(raw) : NodePath2.resolve(workspaceRoot, raw);
    if (!isWithinAllowedRoot(resolved, workspaceRoot)) continue;
    try {
      const stat = NodeFS.statSync(resolved);
      if (stat.isFile() && stat.size > 0 && stat.size <= MAX_ARTIFACT_FILE_BYTES) {
        candidates.add(resolved);
      }
    } catch {
    }
  }
  return [...candidates].slice(0, 6);
}
async function publishArtifactsToFeishu(opts) {
  const targets = opts.chatIds.filter((id) => id.trim().length > 0);
  if (targets.length === 0) return [];
  const primaryChatId = targets[0];
  const tagged = extractTaggedArtifacts(opts.outputText);
  const docsToPublish = [...tagged.docs];
  const sheetsToPublish = [...tagged.sheets];
  const filePaths = extractWorkspaceFilePaths(opts.outputText, opts.workspaceRoot);
  const binaryFilesToUpload = [];
  for (const fp of filePaths) {
    const ext = NodePath2.extname(fp).toLowerCase();
    const base = NodePath2.basename(fp, ext);
    if (ext === ".md" && docsToPublish.length < 3) {
      const content = NodeFS.readFileSync(fp, "utf8").trim();
      if (content) docsToPublish.push({ title: base, markdown: content });
    } else if ((ext === ".csv" || ext === ".tsv") && sheetsToPublish.length < 3) {
      const content = NodeFS.readFileSync(fp, "utf8").trim();
      if (content) {
        const normalized = ext === ".tsv" ? content.replace(/\t/g, ",") : content;
        sheetsToPublish.push(parseSheetBody(normalized, base));
      }
    } else if (ext === ".xlsx" || ext === ".docx" || ext === ".pdf") {
      binaryFilesToUpload.push(fp);
    }
  }
  if (docsToPublish.length === 0 && sheetsToPublish.length === 0 && binaryFilesToUpload.length === 0 && (opts.forcePublish || isDocOrTablePrompt(opts.prompt))) {
    const cleanOutput = opts.outputText.trim();
    const hasMarkdownTable = /\|[^\n]+\|\n\|[\s:-]+(?:\|[\s:-]+)+\|/m.test(cleanOutput);
    if (hasMarkdownTable) {
      sheetsToPublish.push(parseSheetBody(cleanOutput, opts.explicitTitle || "T3 Code Table"));
    }
    if (cleanOutput.length >= 120 || opts.forcePublish) {
      docsToPublish.push({
        title: opts.explicitTitle || "T3 Code Output",
        markdown: cleanOutput || "(empty)"
      });
    }
  }
  const delivered = [];
  for (const doc of docsToPublish.slice(0, 3)) {
    try {
      const res = await createCloudDoc(opts.api, doc.title, doc.markdown, {
        userOpenId: opts.userOpenId,
        chatId: primaryChatId
      });
      delivered.push({ kind: "doc", title: doc.title, url: res.url });
    } catch (error) {
      const fileName = `${doc.title.replace(/[\\/:*?"<>|]/g, "_") || "export"}.md`;
      await opts.api.uploadAndSendFile(primaryChatId, fileName, new TextEncoder().encode(doc.markdown)).catch(() => void 0);
      delivered.push({
        kind: "file",
        title: fileName,
        fallbackNotice: isScopeError(error) ? "\u7F3A\u5C11\u98DE\u4E66\u4E91\u6587\u6863\u6743\u9650\uFF08\u8BF7\u5F00\u901A `docx:document` \u4E0E `drive:drive`\uFF09\uFF0C\u5DF2\u81EA\u52A8\u964D\u7EA7\u4E3A Markdown \u6587\u4EF6\u9644\u4EF6\u53D1\u9001\u3002" : `\u521B\u5EFA\u4E91\u6587\u6863\u5931\u8D25\uFF0C\u5DF2\u964D\u7EA7\u4E3A\u6587\u4EF6\u9644\u4EF6\u53D1\u9001\uFF1A${error instanceof Error ? error.message : String(error)}`
      });
    }
  }
  for (const sheet of sheetsToPublish.slice(0, 3)) {
    try {
      const res = await createCloudSheet(opts.api, sheet, {
        userOpenId: opts.userOpenId,
        chatId: primaryChatId
      });
      delivered.push({ kind: "sheet", title: sheet.title, url: res.url });
    } catch (error) {
      const fileName = `${sheet.title.replace(/[\\/:*?"<>|]/g, "_") || "sheet"}.csv`;
      const firstRows = sheet.sheets[0]?.rows ?? [];
      await opts.api.uploadAndSendFile(primaryChatId, fileName, serializeCsvWithBom(firstRows)).catch(() => void 0);
      delivered.push({
        kind: "file",
        title: fileName,
        fallbackNotice: isScopeError(error) ? "\u7F3A\u5C11\u98DE\u4E66\u8868\u683C\u6743\u9650\uFF08\u8BF7\u5F00\u901A `sheets:spreadsheet` \u4E0E `drive:drive`\uFF09\uFF0C\u5DF2\u81EA\u52A8\u964D\u7EA7\u4E3A UTF-8 CSV \u9644\u4EF6\u53D1\u9001\u3002" : `\u521B\u5EFA\u98DE\u4E66\u8868\u683C\u5931\u8D25\uFF0C\u5DF2\u964D\u7EA7\u4E3A CSV \u9644\u4EF6\u53D1\u9001\uFF1A${error instanceof Error ? error.message : String(error)}`
      });
    }
  }
  for (const fp of binaryFilesToUpload) {
    const fileName = NodePath2.basename(fp);
    const bytes = NodeFS.readFileSync(fp);
    await opts.api.uploadAndSendFile(primaryChatId, fileName, bytes).catch(() => void 0);
    delivered.push({ kind: "file", title: fileName });
  }
  return delivered;
}

// src/entries/feishu/router.ts
function normalizeHarnessAlias(raw) {
  const val = (raw ?? "").trim().toLowerCase();
  if (!val) return "";
  if (val === "ag" || val === "agy" || val === "antigravity") return "antigravity";
  if (val === "claude" || val === "claude-code" || val === "cc" || val === "claudeagent") {
    return "claudeAgent";
  }
  if (val === "codex" || val === "cx") return "codex";
  if (val === "opencode" || val === "oc") return "opencode";
  if (val === "dsh" || val === "deepseek") return "dsh";
  if (val === "cb" || val === "codebuddy" || val === "workbuddy") return "codebuddy";
  if (val === "trae") return "trae";
  if (val === "qoder") return "qoder";
  return val;
}
function isKnownHarnessToken(raw) {
  const lower = raw.trim().toLowerCase();
  return [
    "ag",
    "agy",
    "antigravity",
    "claude",
    "claude-code",
    "cc",
    "claudeagent",
    "codex",
    "cx",
    "opencode",
    "oc",
    "dsh",
    "deepseek",
    "cb",
    "codebuddy",
    "workbuddy",
    "trae",
    "qoder"
  ].includes(lower);
}
function extractIncomingContent(msgType, rawContent) {
  const type = (msgType || "text").trim().toLowerCase();
  let parsed = {};
  try {
    parsed = JSON.parse(rawContent || "{}");
  } catch {
    return {
      text: rawContent.trim(),
      resources: [],
      mentioned: rawContent.includes("@_user_")
    };
  }
  if (type === "text" || type === "") {
    const text = typeof parsed.text === "string" ? parsed.text : "";
    return {
      text: text.trim(),
      resources: [],
      mentioned: text.includes("@_user_")
    };
  }
  if (type === "image") {
    const key = typeof parsed.image_key === "string" ? parsed.image_key.trim() : "";
    return {
      text: "",
      resources: key ? [{ key, type: "image", name: "feishu-image.png" }] : [],
      mentioned: false
    };
  }
  if (type === "file" || type === "media" || type === "audio") {
    const fileKey = typeof parsed.file_key === "string" ? parsed.file_key.trim() : "";
    const imageKey = typeof parsed.image_key === "string" ? parsed.image_key.trim() : "";
    const fileName = typeof parsed.file_name === "string" && parsed.file_name.trim() ? parsed.file_name.trim() : type === "audio" ? "feishu-audio" : "feishu-file";
    const resources = [];
    if (fileKey) resources.push({ key: fileKey, type: "file", name: fileName });
    if (imageKey) resources.push({ key: imageKey, type: "image", name: "feishu-image.png" });
    return { text: "", resources, mentioned: false };
  }
  if (type === "post") {
    const postObj = parsed.zh_cn ?? parsed.en_us ?? parsed.ja_jp ?? (Array.isArray(parsed.content) ? parsed : void 0) ?? Object.values(parsed).find(
      (v) => v !== null && typeof v === "object" && Array.isArray(v.content)
    );
    if (!postObj) {
      return { text: rawContent.trim(), resources: [], mentioned: false };
    }
    const lines = [];
    const resources = [];
    let mentioned = false;
    if (typeof postObj.title === "string" && postObj.title.trim()) {
      lines.push(postObj.title.trim());
    }
    const paragraphs = Array.isArray(postObj.content) ? postObj.content : [];
    for (const para of paragraphs) {
      if (!Array.isArray(para)) continue;
      let line = "";
      for (const node of para) {
        if (!node || typeof node !== "object") continue;
        const n = node;
        const tag = String(n.tag ?? "");
        if (tag === "text") {
          line += String(n.text ?? "");
        } else if (tag === "a") {
          const lbl = String(n.text ?? "").trim();
          const href = String(n.href ?? "").trim();
          line += lbl || href;
        } else if (tag === "at") {
          mentioned = true;
          const uid = String(n.user_id ?? "");
          const uname = String(n.user_name ?? "").trim();
          if (!uid.startsWith("_user_") && isKnownHarnessToken(uname)) {
            line += `@${uname} `;
          }
        } else if (tag === "code_block" || tag === "pre") {
          const lang = String(n.language ?? "");
          const codeText = String(n.text ?? "");
          line += `
\`\`\`${lang}
${codeText}
\`\`\`
`;
        } else if (tag === "img") {
          const key = String(n.image_key ?? "").trim();
          if (key) resources.push({ key, type: "image", name: "feishu-image.png" });
        } else if (tag === "media") {
          const key = String(n.file_key ?? "").trim();
          const name = String(n.file_name ?? "feishu-media").trim();
          if (key) resources.push({ key, type: "file", name });
        }
      }
      if (line.trim()) lines.push(line.trimEnd());
    }
    const combined = lines.join("\n").trim();
    return {
      text: combined,
      resources,
      mentioned: mentioned || combined.includes("@_user_")
    };
  }
  return { text: rawContent.trim(), resources: [], mentioned: false };
}
function extractWorkspaceMentions(prompt) {
  const re = /(?:^|\s)@([A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.\-/]*|\.[A-Za-z0-9]+))/g;
  const out = [];
  let match;
  while ((match = re.exec(prompt)) !== null) {
    const candidate = (match[1] ?? "").replace(/[.,;:!?"')]+$/, "");
    if (!candidate || candidate.startsWith("_user_")) continue;
    if (!out.includes(candidate)) out.push(candidate);
  }
  return out;
}
var MENTION_TOKEN_RE = /@_user_\d+\s*/g;
var REINS_SLASH_RE = /^\/reins(?:\s+(.*))?$/is;
var HARNESS_PREFIX_RE = /^\/([a-z0-9_-]+)(?:\s+([\s\S]*))?$/i;
var HARNESS_AT_RE = /^@([a-z0-9_-]+)(?:\s+([\s\S]*))?$/i;
var FORCE_NEW_RE = /^(?:new|\/new|新开[:：\s]+)\s*([\s\S]+)$/i;
var INDEX_REF_RE = /^#([1-9]\d?)(?:\s*[:：]\s*|\s+)([\s\S]+)$/;
var ID_REF_RE = /^#([0-9a-z_-]{6,48})(?:\s*[:：]\s*|\s+)([\s\S]+)$/i;
var CONTINUE_LAST_RE = /^(?:c|continue|继续|追问)(?:\s*[:：]\s*|\s+)([\s\S]+)$/i;
function parseMessage(rawText, quoted, defaultHarness, addressed) {
  const cleanText = rawText.replace(MENTION_TOKEN_RE, "").trim();
  const baseHarness = defaultHarness || "codex";
  const resolveBody = (harness, body) => {
    const trimmed = body.trim();
    const forceNewMatch = FORCE_NEW_RE.exec(trimmed);
    if (forceNewMatch) {
      return {
        action: "run",
        harness,
        prompt: (forceNewMatch[1] ?? "").trim(),
        cleanText,
        mode: "new",
        explicitNew: true
      };
    }
    const idxMatch = INDEX_REF_RE.exec(trimmed);
    if (idxMatch) {
      return {
        action: "run",
        harness,
        prompt: (idxMatch[2] ?? "").trim(),
        cleanText,
        mode: "continue_index",
        sessionIndex: Number.parseInt(idxMatch[1], 10)
      };
    }
    const idMatch = ID_REF_RE.exec(trimmed);
    if (idMatch) {
      return {
        action: "run",
        harness,
        prompt: (idMatch[2] ?? "").trim(),
        cleanText,
        mode: "continue_id",
        sessionId: idMatch[1]
      };
    }
    const contMatch = CONTINUE_LAST_RE.exec(trimmed);
    if (contMatch) {
      return {
        action: "run",
        harness,
        prompt: (contMatch[1] ?? "").trim(),
        cleanText,
        mode: "continue_last"
      };
    }
    if (quoted && (quoted.providerInstanceId === harness || addressed)) {
      return {
        action: "run",
        harness: quoted.providerInstanceId || harness,
        prompt: trimmed,
        cleanText,
        mode: "continue_quoted",
        sessionId: quoted.threadId
      };
    }
    return {
      action: "run",
      harness,
      prompt: trimmed,
      cleanText,
      mode: "new"
    };
  };
  const reinsMatch = REINS_SLASH_RE.exec(cleanText);
  if (reinsMatch) {
    const rest = (reinsMatch[1] ?? "").trim();
    if (!rest) {
      return { action: "help", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    const parts = rest.split(/\s+/);
    const sub = (parts[0] ?? "").toLowerCase();
    const arg = rest.slice(sub.length).trim();
    if (sub === "help" || sub === "?" || sub === "\uFF1F" || sub === "\u5E2E\u52A9" || sub === "commands" || sub === "actions") {
      return { action: "help", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (sub === "hosts" || sub === "status") {
      return { action: "hosts", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (sub === "roots") {
      return { action: "roots", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (sub === "projects" || sub === "project-list") {
      return { action: "projects", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (sub === "project" || sub === "group") {
      return {
        action: arg ? "project_group" : "projects",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg
      };
    }
    if (sub === "sync-projects" || sub === "sync_projects") {
      return { action: "sync_projects", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (sub === "bind") {
      return {
        action: "bind_project",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg
      };
    }
    if (sub === "cd") {
      return { action: "cd", harness: baseHarness, prompt: "", cleanText, mode: "new", arg };
    }
    if (sub === "use") {
      return {
        action: "use",
        harness: normalizeHarnessAlias(arg) || baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg
      };
    }
    if (sub === "models" || sub === "models-refresh") {
      const tokens = arg.split(/\s+/).filter(Boolean);
      const refresh = sub === "models-refresh" || tokens.includes("refresh") || tokens.includes("\u5237\u65B0");
      const target = tokens.find((t) => t !== "refresh" && t !== "\u5237\u65B0");
      return {
        action: "models",
        harness: normalizeHarnessAlias(target) || baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        refreshModels: refresh
      };
    }
    if (sub === "model") {
      return { action: "model", harness: baseHarness, prompt: "", cleanText, mode: "new", arg };
    }
    if (sub === "mode" || sub === "perm" || sub === "permissions") {
      return { action: "mode", harness: baseHarness, prompt: "", cleanText, mode: "new", arg };
    }
    if (sub === "quota" || sub === "usage" || sub === "quota-refresh") {
      const tokens = arg.split(/\s+/).filter(Boolean);
      const refresh = sub === "quota-refresh" || tokens.includes("refresh") || tokens.includes("\u5237\u65B0");
      const target = tokens.find((t) => t !== "refresh" && t !== "\u5237\u65B0");
      return {
        action: "quota",
        harness: normalizeHarnessAlias(target) || baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        refreshQuota: refresh
      };
    }
    if (sub === "sync") {
      return { action: "sync_session", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (sub === "autoreview" || sub === "auto-review") {
      return {
        action: "autoreview",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg
      };
    }
    if (sub === "review" || sub === "review-last") {
      return {
        action: "review_last",
        harness: baseHarness,
        targetHarness: normalizeHarnessAlias(arg) || void 0,
        prompt: "",
        cleanText,
        mode: "new",
        arg
      };
    }
    if (sub === "doc" || sub === "docx" || sub === "export-doc") {
      return {
        action: "export_doc",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg
      };
    }
    if (sub === "pipeline" || sub === "pipe") {
      if (!arg) {
        return { action: "autoreview", harness: baseHarness, prompt: "", cleanText, mode: "new" };
      }
      return {
        ...resolveBody(baseHarness, arg),
        autoReview: true
      };
    }
    if (sub === "list" || sub === "ls" || sub === "sessions") {
      return { action: "sessions", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (sub === "handoff") {
      const targetToken = parts[1] ?? "";
      const task = rest.replace(/^handoff\s+\S+\s*/i, "").trim();
      return {
        action: "handoff",
        harness: baseHarness,
        targetHarness: normalizeHarnessAlias(targetToken) || targetToken,
        prompt: task,
        cleanText,
        mode: "new"
      };
    }
    if (sub === "clear" || sub === "reset") {
      return { action: "clear", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    return resolveBody(baseHarness, rest);
  }
  const lower = cleanText.toLowerCase();
  if (addressed || cleanText.startsWith("/")) {
    if (/^(?:help|\/help|\?|？|帮助|commands|\/commands|actions|\/actions)$/i.test(cleanText)) {
      return { action: "help", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (/^(?:hosts|\/hosts|status|\/status)$/i.test(cleanText)) {
      return { action: "hosts", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (/^(?:roots|\/roots)$/i.test(cleanText)) {
      return { action: "roots", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (/^(?:projects|\/projects|project-list|项目|项目列表)$/i.test(cleanText)) {
      return { action: "projects", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (/^(?:sync-projects|sync_projects|\/sync-projects|一键建群)$/i.test(cleanText)) {
      return { action: "sync_projects", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    const projGrpMatch = /^(?:\/project|project|建群)(?:\s+([\s\S]+))?$/i.exec(cleanText);
    if (projGrpMatch) {
      const arg = (projGrpMatch[1] ?? "").trim();
      return {
        action: arg ? "project_group" : "projects",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg
      };
    }
    const bindMatch = /^(?:\/bind|bind)\s+([\s\S]+)$/i.exec(cleanText);
    if (bindMatch) {
      return {
        action: "bind_project",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg: (bindMatch[1] ?? "").trim()
      };
    }
    const cdMatch = /^(?:\/cd|cd)\s+([\s\S]+)$/i.exec(cleanText);
    if (cdMatch) {
      return {
        action: "cd",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg: (cdMatch[1] ?? "").trim()
      };
    }
    const useMatch = /^(?:\/use|use)\s+(\S+)$/i.exec(cleanText);
    if (useMatch) {
      const target = normalizeHarnessAlias(useMatch[1]) || useMatch[1];
      return {
        action: "use",
        harness: target,
        prompt: "",
        cleanText,
        mode: "new",
        arg: useMatch[1]
      };
    }
    if (/^(?:刷新模型|models-refresh|\/models-refresh)$/i.test(cleanText)) {
      return {
        action: "models",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        refreshModels: true
      };
    }
    const modelsMatch = /^(?:models|\/models|模型)(?:\s+([\s\S]+))?$/i.exec(cleanText);
    if (modelsMatch) {
      const tokens = (modelsMatch[1] ?? "").trim().split(/\s+/).filter(Boolean);
      const refresh = tokens.includes("refresh") || tokens.includes("\u5237\u65B0");
      const target = tokens.find((t) => t !== "refresh" && t !== "\u5237\u65B0");
      return {
        action: "models",
        harness: normalizeHarnessAlias(target) || baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        refreshModels: refresh
      };
    }
    const modelMatch = /^(?:\/model|model)\s+([\s\S]+)$/i.exec(cleanText);
    if (modelMatch) {
      return {
        action: "model",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg: (modelMatch[1] ?? "").trim()
      };
    }
    const modeMatch = /^(?:mode|\/mode|perm|permissions|\/permissions)(?:\s+([\s\S]+))?$/i.exec(
      cleanText
    );
    if (modeMatch) {
      return {
        action: "mode",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg: (modeMatch[1] ?? "").trim()
      };
    }
    if (/^(?:刷新额度|quota-refresh|\/quota-refresh)$/i.test(cleanText)) {
      return {
        action: "quota",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        refreshQuota: true
      };
    }
    const quotaMatch = /^(?:quota|\/quota|usage|\/usage|额度|剩余额度|用量)(?:\s+([\s\S]+))?$/i.exec(cleanText);
    if (quotaMatch) {
      const tokens = (quotaMatch[1] ?? "").trim().split(/\s+/).filter(Boolean);
      const refresh = tokens.includes("refresh") || tokens.includes("\u5237\u65B0");
      const target = tokens.find((t) => t !== "refresh" && t !== "\u5237\u65B0");
      return {
        action: "quota",
        harness: normalizeHarnessAlias(target) || baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        refreshQuota: refresh
      };
    }
    if (/^(?:sync|\/sync|同步|同步结果)$/i.test(cleanText)) {
      return { action: "sync_session", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    const autoRevMatch = /^(?:autoreview|\/autoreview|auto-review|自动审阅)(?:\s+([\s\S]+))?$/i.exec(cleanText);
    if (autoRevMatch) {
      return {
        action: "autoreview",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg: (autoRevMatch[1] ?? "").trim()
      };
    }
    const revMatch = /^(?:review|review-last|\/review-last|审阅)(?:\s+([\s\S]+))?$/i.exec(
      cleanText
    );
    if (revMatch) {
      const arg = (revMatch[1] ?? "").trim();
      return {
        action: "review_last",
        harness: baseHarness,
        targetHarness: normalizeHarnessAlias(arg) || void 0,
        prompt: "",
        cleanText,
        mode: "new",
        arg
      };
    }
    const docMatch = /^(?:doc|docx|export-doc|\/doc|\/docx|转飞书文档|发飞书文档|生成飞书文档|生成飞书云文档|导出飞书文档)(?:\s+([\s\S]+))?$/i.exec(
      cleanText
    );
    if (docMatch) {
      return {
        action: "export_doc",
        harness: baseHarness,
        prompt: "",
        cleanText,
        mode: "new",
        arg: (docMatch[1] ?? "").trim()
      };
    }
    const pipeMatch = /^(?:\/pipeline|\/pipe)(?:\s+([\s\S]+))?$/i.exec(cleanText);
    if (pipeMatch) {
      const arg = (pipeMatch[1] ?? "").trim();
      if (!arg) {
        return { action: "autoreview", harness: baseHarness, prompt: "", cleanText, mode: "new" };
      }
      return {
        ...resolveBody(baseHarness, arg),
        autoReview: true
      };
    }
    if (lower === "list" || lower === "ls" || lower === "sessions" || lower === "/list" || lower === "/ls" || lower === "/sessions") {
      return { action: "sessions", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    if (lower === "clear" || lower === "/clear" || lower === "reset") {
      return { action: "clear", harness: baseHarness, prompt: "", cleanText, mode: "new" };
    }
    const hpMatch = HARNESS_PREFIX_RE.exec(cleanText);
    if (hpMatch && isKnownHarnessToken(hpMatch[1] ?? "")) {
      const h = normalizeHarnessAlias(hpMatch[1]);
      const body = (hpMatch[2] ?? "").trim();
      if (!body) return { action: "help", harness: h, prompt: "", cleanText, mode: "new" };
      const bodyLower = body.toLowerCase();
      if (bodyLower === "list" || bodyLower === "sessions") {
        return { action: "sessions", harness: h, prompt: "", cleanText, mode: "new" };
      }
      if (bodyLower === "models") {
        return { action: "models", harness: h, prompt: "", cleanText, mode: "new" };
      }
      return resolveBody(h, body);
    }
    const atMatch = HARNESS_AT_RE.exec(cleanText);
    if (atMatch && isKnownHarnessToken(atMatch[1] ?? "")) {
      const h = normalizeHarnessAlias(atMatch[1]);
      const body = (atMatch[2] ?? "").trim();
      if (!body) return { action: "use", harness: h, prompt: "", cleanText, mode: "new" };
      const bodyLower = body.toLowerCase();
      if (bodyLower === "list" || bodyLower === "sessions") {
        return { action: "sessions", harness: h, prompt: "", cleanText, mode: "new" };
      }
      if (bodyLower === "models") {
        return { action: "models", harness: h, prompt: "", cleanText, mode: "new" };
      }
      return resolveBody(h, body);
    }
  }
  return resolveBody(baseHarness, cleanText);
}
function parseFreeTextQuestionAnswer(question, rawText) {
  const trimmed = rawText.trim();
  if (!trimmed) return null;
  if (question.multiSelect) {
    const parts = trimmed.split(/[,，\s]+/).map((p) => p.trim()).filter(Boolean);
    const chosen = [];
    for (const part of parts) {
      const num2 = Number.parseInt(part.replace(/^#/, ""), 10);
      if (Number.isFinite(num2) && num2 >= 1 && num2 <= question.options.length) {
        const opt = question.options[num2 - 1];
        chosen.push(opt.value ?? opt.label);
      } else {
        chosen.push(part);
      }
    }
    return chosen.length > 0 ? chosen : null;
  }
  const num = Number.parseInt(trimmed.replace(/^#/, ""), 10);
  if (/^(?:#)?\d+$/.test(trimmed) && Number.isFinite(num) && num >= 1 && num <= question.options.length) {
    const opt = question.options[num - 1];
    return opt.value ?? opt.label;
  }
  return trimmed;
}

// src/entries/feishu/protobuf.ts
var textEncoder = new TextEncoder();
var textDecoder = new TextDecoder();
function encodeVarint(value) {
  let v = value & 0xffffffffffffffffn;
  const bytes = [];
  while (v >= 0x80n) {
    bytes.push(Number(v & 0x7fn) | 128);
    v >>= 7n;
  }
  bytes.push(Number(v));
  return Uint8Array.from(bytes);
}
function encodeTag(fieldNum, wireType) {
  return encodeVarint(BigInt(fieldNum << 3 | wireType));
}
function encodeLengthDelimited(fieldNum, data) {
  const tag = encodeTag(fieldNum, 2);
  const len = encodeVarint(BigInt(data.length));
  const out = new Uint8Array(tag.length + len.length + data.length);
  out.set(tag, 0);
  out.set(len, tag.length);
  out.set(data, tag.length + len.length);
  return out;
}
function encodeString(fieldNum, value) {
  return encodeLengthDelimited(fieldNum, textEncoder.encode(value));
}
function encodeHeader(header) {
  const parts = [];
  if (header.key.length > 0) parts.push(encodeString(1, header.key));
  if (header.value.length > 0) parts.push(encodeString(2, header.value));
  return concatBytes(parts);
}
function concatBytes(chunks) {
  let total = 0;
  for (const chunk of chunks) total += chunk.length;
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.length;
  }
  return out;
}
function marshalPbFrame(frame) {
  const chunks = [];
  if (frame.seqId && frame.seqId !== 0n) {
    chunks.push(encodeTag(1, 0), encodeVarint(frame.seqId));
  }
  if (frame.logId && frame.logId !== 0n) {
    chunks.push(encodeTag(2, 0), encodeVarint(frame.logId));
  }
  if (frame.service && frame.service !== 0) {
    chunks.push(encodeTag(3, 0), encodeVarint(BigInt(frame.service >>> 0)));
  }
  if (frame.method && frame.method !== 0) {
    chunks.push(encodeTag(4, 0), encodeVarint(BigInt(frame.method >>> 0)));
  }
  if (frame.headers) {
    for (const h of frame.headers) {
      chunks.push(encodeLengthDelimited(5, encodeHeader(h)));
    }
  }
  if (frame.payloadEncoding && frame.payloadEncoding.length > 0) {
    chunks.push(encodeString(6, frame.payloadEncoding));
  }
  if (frame.payloadType && frame.payloadType.length > 0) {
    chunks.push(encodeString(7, frame.payloadType));
  }
  if (frame.payload && frame.payload.length > 0) {
    chunks.push(encodeLengthDelimited(8, frame.payload));
  }
  if (frame.logIdNew && frame.logIdNew.length > 0) {
    chunks.push(encodeString(9, frame.logIdNew));
  }
  return concatBytes(chunks);
}
function readVarint(buf, start) {
  let result = 0n;
  let shift = 0n;
  let pos = start;
  while (pos < buf.length && shift < 70n) {
    const byte = buf[pos];
    pos += 1;
    result |= BigInt(byte & 127) << shift;
    if ((byte & 128) === 0) {
      return { value: result, next: pos };
    }
    shift += 7n;
  }
  throw new Error("Invalid protobuf varint");
}
function skipField(buf, pos, wireType) {
  switch (wireType) {
    case 0:
      return readVarint(buf, pos).next;
    case 1:
      if (pos + 8 > buf.length) throw new Error("Truncated 64-bit protobuf field");
      return pos + 8;
    case 2: {
      const len = readVarint(buf, pos);
      const end = len.next + Number(len.value);
      if (end > buf.length) throw new Error("Truncated length-delimited protobuf field");
      return end;
    }
    case 5:
      if (pos + 4 > buf.length) throw new Error("Truncated 32-bit protobuf field");
      return pos + 4;
    default:
      throw new Error(`Unsupported protobuf wire type ${wireType}`);
  }
}
function unmarshalHeader(buf) {
  let key = "";
  let value = "";
  let pos = 0;
  while (pos < buf.length) {
    const tag = readVarint(buf, pos);
    pos = tag.next;
    const fieldNum = Number(tag.value >> 3n);
    const wireType = Number(tag.value & 7n);
    if (wireType === 2 && (fieldNum === 1 || fieldNum === 2)) {
      const len = readVarint(buf, pos);
      const end = len.next + Number(len.value);
      if (end > buf.length) throw new Error("Truncated header field");
      const str = textDecoder.decode(buf.subarray(len.next, end));
      if (fieldNum === 1) key = str;
      else value = str;
      pos = end;
    } else {
      pos = skipField(buf, pos, wireType);
    }
  }
  return { key, value };
}
function unmarshalPbFrame(buf) {
  let seqId = 0n;
  let logId = 0n;
  let service = 0;
  let method = 0;
  const headers = [];
  let payloadEncoding = "";
  let payloadType = "";
  let payload = new Uint8Array(0);
  let logIdNew = "";
  let pos = 0;
  while (pos < buf.length) {
    const tag = readVarint(buf, pos);
    pos = tag.next;
    const fieldNum = Number(tag.value >> 3n);
    const wireType = Number(tag.value & 7n);
    if (wireType === 0) {
      const v = readVarint(buf, pos);
      pos = v.next;
      if (fieldNum === 1) seqId = v.value;
      else if (fieldNum === 2) logId = v.value;
      else if (fieldNum === 3) service = Number(BigInt.asIntN(32, v.value));
      else if (fieldNum === 4) method = Number(BigInt.asIntN(32, v.value));
    } else if (wireType === 2) {
      const len = readVarint(buf, pos);
      const end = len.next + Number(len.value);
      if (end > buf.length) throw new Error("Truncated frame length-delimited field");
      const slice = buf.subarray(len.next, end);
      pos = end;
      if (fieldNum === 5) headers.push(unmarshalHeader(slice));
      else if (fieldNum === 6) payloadEncoding = textDecoder.decode(slice);
      else if (fieldNum === 7) payloadType = textDecoder.decode(slice);
      else if (fieldNum === 8) payload = new Uint8Array(slice);
      else if (fieldNum === 9) logIdNew = textDecoder.decode(slice);
    } else {
      pos = skipField(buf, pos, wireType);
    }
  }
  return {
    seqId,
    logId,
    service,
    method,
    headers,
    payloadEncoding,
    payloadType,
    payload,
    logIdNew
  };
}
function frameHeader(frame, key) {
  return frame.headers.find((h) => h.key === key)?.value ?? "";
}

// src/entries/feishu/wsClient.ts
var FEISHU_WS_ENDPOINT = "https://open.feishu.cn/callback/ws/endpoint";
var FeishuWSClient = class {
  appId;
  appSecret;
  onEvent;
  onConnect;
  onStatus;
  stopped = false;
  ws = null;
  seq = 1n;
  lastRecvAt = 0;
  constructor(opts) {
    this.appId = opts.appId;
    this.appSecret = opts.appSecret;
    this.onEvent = opts.onEvent;
    this.onConnect = opts.onConnect;
    this.onStatus = opts.onStatus;
  }
  start() {
    void this.runLoop();
  }
  stop() {
    this.stopped = true;
    this.onStatus?.("stopped");
    if (this.ws) {
      try {
        this.ws.close(1e3, "stopped");
      } catch {
      }
      this.ws = null;
    }
  }
  async runLoop() {
    let backoffMs = 2e3;
    while (!this.stopped) {
      try {
        this.onStatus?.("connecting");
        const { wsUrl, serviceId, pingSec } = await this.fetchEndpoint();
        if (this.stopped) return;
        backoffMs = 2e3;
        await this.serveSession(wsUrl, serviceId, pingSec);
      } catch (error) {
        if (this.stopped) return;
        const msg = error instanceof Error ? error.message : String(error);
        this.onStatus?.(`reconnecting: ${msg}`);
        await sleepMs(backoffMs);
        backoffMs = Math.min(backoffMs * 2, 2e4);
        continue;
      }
      if (!this.stopped) {
        await sleepMs(1e3);
      }
    }
  }
  async fetchEndpoint() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1e4);
    try {
      const resp = await fetch(FEISHU_WS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          locale: "zh"
        },
        body: JSON.stringify({ AppID: this.appId, AppSecret: this.appSecret }),
        signal: controller.signal
      });
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }
      const parsed = await resp.json();
      if (parsed.code !== 0 || !parsed.data?.URL) {
        throw new Error(`Feishu ws endpoint error ${parsed.code ?? -1}: ${parsed.msg ?? "empty"}`);
      }
      const u = new URL(parsed.data.URL);
      const serviceId = Number.parseInt(u.searchParams.get("service_id") ?? "0", 10) || 0;
      const pingSec = parsed.data.ClientConfig?.PingInterval || 90;
      return {
        wsUrl: parsed.data.URL,
        serviceId,
        pingSec
      };
    } finally {
      clearTimeout(timer);
    }
  }
  serveSession(wsUrl, serviceId, pingSec) {
    return new Promise((resolve7, reject) => {
      const socket = new WebSocket(wsUrl);
      socket.binaryType = "arraybuffer";
      this.ws = socket;
      this.lastRecvAt = Date.now();
      const pingIntervalSec = Math.min(Math.max(pingSec, 15), 30);
      const pingMs = pingIntervalSec * 1e3;
      const idleTimeoutMs = (pingIntervalSec * 2 + 20) * 1e3;
      let pingTimer = null;
      let settled = false;
      const cleanup = () => {
        if (pingTimer) {
          clearInterval(pingTimer);
          pingTimer = null;
        }
        if (this.ws === socket) {
          this.ws = null;
        }
      };
      const finish = (err) => {
        if (settled) return;
        settled = true;
        cleanup();
        if (err) reject(err);
        else resolve7();
      };
      socket.addEventListener("open", () => {
        if (this.stopped) {
          socket.close(1e3, "stopped");
          return;
        }
        this.lastRecvAt = Date.now();
        this.onStatus?.("connected");
        this.onConnect?.();
        pingTimer = setInterval(() => {
          if (this.stopped || socket.readyState !== WebSocket.OPEN) return;
          if (Date.now() - this.lastRecvAt > idleTimeoutMs) {
            try {
              socket.close(4e3, "read watchdog timeout");
            } catch {
            }
            return;
          }
          this.seq += 1n;
          const pingFrame = marshalPbFrame({
            seqId: this.seq,
            service: serviceId,
            method: 0,
            headers: [{ key: "type", value: "ping" }]
          });
          try {
            socket.send(pingFrame);
          } catch {
            try {
              socket.close(4001, "ping failed");
            } catch {
            }
          }
        }, pingMs);
      });
      socket.addEventListener("message", (event) => {
        this.lastRecvAt = Date.now();
        void this.handleMessage(socket, event.data);
      });
      socket.addEventListener("error", () => {
        this.onStatus?.("error");
        finish(new Error("Feishu WebSocket error"));
      });
      socket.addEventListener("close", () => {
        if (!this.stopped) {
          this.onStatus?.("disconnected");
        }
        finish();
      });
    });
  }
  async handleMessage(socket, raw) {
    let bytes;
    if (raw instanceof ArrayBuffer) {
      bytes = new Uint8Array(raw);
    } else if (ArrayBuffer.isView(raw)) {
      bytes = new Uint8Array(raw.buffer, raw.byteOffset, raw.byteLength);
    } else if (typeof raw === "string") {
      bytes = new TextEncoder().encode(raw);
    } else {
      return;
    }
    let frame;
    try {
      frame = unmarshalPbFrame(bytes);
    } catch {
      return;
    }
    if (frame.method === 0) {
      return;
    }
    if (frame.method === 1) {
      const msgType = frameHeader(frame, "type");
      const startMs = Date.now();
      let ack = { code: 200 };
      try {
        const res = await this.onEvent(msgType, frame.payload);
        if (res) ack = res;
      } catch {
        ack = { code: 500 };
      }
      const elapsedMs = Date.now() - startMs;
      const responsePayload = {
        code: ack.code,
        ...ack.headers ? { headers: ack.headers } : {},
        ...ack.data && ack.data.length > 0 ? { data: Buffer.from(ack.data).toString("base64") } : {}
      };
      const reply = marshalPbFrame({
        seqId: frame.seqId,
        logId: frame.logId,
        service: frame.service,
        method: frame.method,
        headers: [...frame.headers, { key: "biz_rt", value: String(elapsedMs) }],
        payload: new TextEncoder().encode(JSON.stringify(responsePayload))
      });
      if (socket.readyState === WebSocket.OPEN) {
        try {
          socket.send(reply);
        } catch {
        }
      }
    }
  }
};
function sleepMs(ms) {
  return new Promise((resolve7) => setTimeout(resolve7, ms));
}

// src/entries/feishu/adapter.ts
var SEEN_MEMORY_TTL_MS = 10 * 6e4;
var SEEN_MEMORY_MAX = 512;
var SEEN_DISK_TTL_MS = 48 * 36e5;
var SEEN_DISK_MAX = 600;
var CATCHUP_INTERVAL_MS = 45e3;
var STREAM_PATCH_THROTTLE_MS = 3e3;
var IDLE_STALL_MS = 15 * 6e4;
var APPROVAL_STALL_MS = 2 * 36e5;
function makeId(prefix) {
  return `${prefix}_${NodeCrypto3.randomBytes(8).toString("hex")}`;
}
function safeParseJsonObject(raw) {
  try {
    const parsed = JSON.parse(raw || "{}");
    return parsed !== null && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return null;
  }
}
var FeishuAdapter = class {
  store;
  bridge;
  runtimes = /* @__PURE__ */ new Map();
  seenMemory = /* @__PURE__ */ new Map();
  activeWatchers = /* @__PURE__ */ new Map();
  pendingApprovals = /* @__PURE__ */ new Map();
  pendingQuestions = /* @__PURE__ */ new Map();
  chatActiveQuestion = /* @__PURE__ */ new Map();
  reviewRecords = /* @__PURE__ */ new Map();
  syncConnection;
  stopConnection;
  stopAll;
  getRuntimeStatus;
  handleWebhook;
  constructor(store, bridge) {
    this.store = store;
    this.bridge = bridge;
    const { runtimes, seenMemory, activeWatchers, pendingApprovals, pendingQuestions, chatActiveQuestion, reviewRecords } = this;
    const markSeen = async (dedupKey) => {
      const now = Date.now();
      const memTs = seenMemory.get(dedupKey);
      if (memTs !== void 0 && now - memTs < SEEN_MEMORY_TTL_MS) {
        return false;
      }
      const persisted = await store.getFeishuState("seen_message", dedupKey);
      if (persisted && now - persisted.ts < SEEN_DISK_TTL_MS) {
        seenMemory.set(dedupKey, now);
        return false;
      }
      seenMemory.set(dedupKey, now);
      if (seenMemory.size > SEEN_MEMORY_MAX) {
        const cutoff = now - SEEN_MEMORY_TTL_MS;
        for (const [k, ts] of seenMemory) {
          if (ts < cutoff) seenMemory.delete(k);
        }
        while (seenMemory.size > SEEN_MEMORY_MAX) {
          const firstKey = seenMemory.keys().next().value;
          if (firstKey) seenMemory.delete(firstKey);
          else break;
        }
      }
      await store.setFeishuState("seen_message", dedupKey, { ts: now });
      await store.pruneFeishuSeenMessages(SEEN_DISK_TTL_MS, SEEN_DISK_MAX);
      return true;
    };
    const getChatPrefs = async (chatId) => store.getFeishuState("chat_prefs", chatId) ?? {};
    const updateChatPrefs = async (chatId, patch) => {
      const prev = await getChatPrefs(chatId);
      const next = { ...prev, ...patch };
      await store.setFeishuState("chat_prefs", chatId, next);
      return next;
    };
    const bindSession = async (opts) => {
      if (opts.msgId) store.setFeishuState("msg_to_thread", opts.msgId, opts.binding);
      if (opts.replyMsgId) store.setFeishuState("msg_to_thread", opts.replyMsgId, opts.binding);
      if (opts.rootId) store.setFeishuState("msg_to_thread", opts.rootId, opts.binding);
      if (opts.threadKey) store.setFeishuState("thread_to_thread", opts.threadKey, opts.binding);
      store.setFeishuState("chat_last_thread", opts.chatId, opts.binding);
    };
    const lookupQuotedBinding = async (parentId, threadKey, rootId) => {
      if (parentId) {
        const byParent = await store.getFeishuState("msg_to_thread", parentId);
        if (byParent) return byParent;
      }
      if (threadKey) {
        const byThread = await store.getFeishuState("thread_to_thread", threadKey);
        if (byThread) return byThread;
      }
      if (rootId) {
        const byRoot = await store.getFeishuState("msg_to_thread", rootId);
        if (byRoot) return byRoot;
      }
      return null;
    };
    const listSyncChatIds = async () => {
      const lastThreads = store.listFeishuState("chat_last_thread");
      const projectChats = store.listFeishuState("project_chats");
      const prefsList = store.listFeishuState("chat_prefs");
      const ids = /* @__PURE__ */ new Set();
      for (const row of lastThreads) ids.add(row.key);
      for (const row of projectChats) {
        if (typeof row.value === "string" && row.value.startsWith("oc_")) ids.add(row.value);
      }
      for (const row of prefsList) {
        if (row.value.dedicatedGroup) ids.add(row.key);
      }
      return [...ids];
    };
    const resolveDeliveryChatIds = async (originChatId, projectId) => {
      const out = /* @__PURE__ */ new Set([originChatId]);
      const bound = await store.getFeishuState("project_chats", projectId);
      if (bound) out.add(bound);
      return [...out];
    };
    const buildHelpCard = (harness, prefs) => buildCardV2({
      title: "T3 Code \xB7 Feishu Console",
      subtitle: `Active provider: ${harness}${prefs.autoReview ? " \xB7 Auto-Review ON" : ""}`,
      bodyMd: [
        "**Session & Prompting**",
        "- Direct message or `@bot <prompt>`: start or continue pinned/quoted session",
        "- `new <prompt>` or `/new <prompt>`: force a new T3 Code thread",
        "- `c <prompt>` / `\u7EE7\u7EED <prompt>`: continue the latest thread in this chat",
        "- `#1 <prompt>` / `#<id> <prompt>`: continue a listed thread",
        "- `sessions` / `list`: list recent threads for this project",
        "",
        "**Projects, Models & Modes**",
        "- `projects` / `\u9879\u76EE`: browse projects & open/create dedicated project groups",
        "- `\u5EFA\u7FA4 <project|#N>` / `\u4E00\u952E\u5EFA\u7FA4`: create private `Reins \xB7 <project>` group(s)",
        "- `/cd <project>` / `/bind <project>`: switch default project for this chat",
        "- `/use <cc|cx|oc|...>`: switch active provider (`claude`, `codex`, `opencode`, ...)",
        "- `models` / `\u5237\u65B0\u6A21\u578B` / `/model <#N|slug> [effort]`: inspect or pick model",
        "- `/mode [full-access|auto-accept-edits|approval-required]`: execution policy",
        "",
        "**Review & Cloud Docs**",
        "- `\u81EA\u52A8\u5BA1\u9605 [on|off]` / `/pipeline <task>`: cross-provider Writer -> Reviewer pipeline",
        "- `\u5BA1\u9605` / `review`: run read-only review on the latest thread",
        "- `\u8F6C\u98DE\u4E66\u6587\u6863 [title]` / `/doc [title]`: export output to Feishu Cloud Doc / Sheet",
        "- `sync` / `clear`: sync live thread status or clear pinned session"
      ].join("\n"),
      color: "blue",
      buttons: [
        { label: "Projects \xB7 \u9879\u76EE\u5217\u8868", value: { action: "reins_open_projects" } },
        { label: "Models \xB7 \u5207\u6362\u6A21\u578B", value: { action: "reins_open_models", harness } },
        {
          label: prefs.autoReview ? "Auto-Review: ON" : "Auto-Review: OFF",
          type: prefs.autoReview ? "primary" : "default",
          value: { action: "reins_toggle_autoreview" }
        },
        { label: "Sync Session \xB7 \u540C\u6B65", value: { action: "reins_sync_session" } }
      ]
    });
    const buildProjectsCard = async (chatId) => {
      const projects = await bridge.listProjects();
      const threads = await bridge.listThreads(null);
      const prefs = await getChatPrefs(chatId);
      const projectChats = await store.listFeishuState("project_chats");
      const groupMap = new Map(projectChats.map((p) => [p.key, p.value]));
      const countMap = /* @__PURE__ */ new Map();
      for (const t of threads) {
        countMap.set(t.projectId, (countMap.get(t.projectId) ?? 0) + 1);
      }
      const sorted = [...projects].sort(
        (a, b) => (countMap.get(b.projectId) ?? 0) - (countMap.get(a.projectId) ?? 0)
      );
      store.setFeishuState(
        "chat_project_cache",
        chatId,
        sorted.map((p) => p.projectId)
      );
      const lines = sorted.slice(0, 12).map((p, idx) => {
        const cnt = countMap.get(p.projectId) ?? 0;
        const bound = groupMap.has(p.projectId) ? " \xB7 \u{1F4AC} \u5DF2\u5EFA\u7FA4" : "";
        const activeMark = prefs.projectId === p.projectId ? " **[\u5F53\u524D]**" : "";
        return `**#${idx + 1} ${p.title}**${activeMark}${bound}
\`${p.workspaceRoot}\` (${cnt} threads)`;
      });
      const buttons = sorted.slice(0, 6).map((p, idx) => ({
        label: `\u5EFA\u7FA4 #${idx + 1} ${p.title.slice(0, 12)}`,
        value: { action: "reins_open_project_group", chat_id: chatId, project_key: p.projectId }
      }));
      buttons.push({
        label: "\u4E00\u952E\u5EFA\u7FA4 (Top 6)",
        type: "primary",
        value: { action: "reins_sync_project_groups", chat_id: chatId }
      });
      return buildCardV2({
        title: `Projects \xB7 ${sorted.length} \u4E2A\u9879\u76EE`,
        subtitle: "\u70B9\u51FB\u5EFA\u7FA4\u6216\u4F7F\u7528 `/cd <#N|name>` \u5207\u6362\u9879\u76EE",
        bodyMd: lines.length > 0 ? lines.join("\n\n") : "\u6682\u65E0\u9879\u76EE\uFF0C\u8BF7\u5148\u5728 T3 Code \u4E2D\u6DFB\u52A0\u9879\u76EE\u3002",
        color: "blue",
        buttons
      });
    };
    const buildModelsCard = async (chatId, requestedHarness, refresh) => {
      const providers = await bridge.listProviders(refresh);
      const prefs = await getChatPrefs(chatId);
      const targetHarness = requestedHarness || prefs.harness || "";
      const enabled = providers.filter((p) => p.enabled && p.installed);
      const pool = enabled.length > 0 ? enabled : providers.filter((p) => p.enabled);
      const provider = pool.find(
        (p) => p.instanceId.toLowerCase() === targetHarness.toLowerCase() || p.driver.toLowerCase() === targetHarness.toLowerCase()
      ) ?? pool[0];
      if (!provider) {
        return buildCardV2({
          title: "Models \xB7 \u65E0\u53EF\u7528 Provider",
          bodyMd: "\u5F53\u524D\u672A\u68C0\u6D4B\u5230\u542F\u7528\u7684 Provider\uFF0C\u8BF7\u5728 T3 Code Settings > Providers \u4E2D\u542F\u7528\u3002",
          color: "orange"
        });
      }
      const models = provider.models.slice(0, 12);
      await store.setFeishuState("chat_model_cache", chatId, {
        harness: provider.instanceId,
        models: models.map((m) => m.slug)
      });
      const lines = models.map((m, idx) => {
        const currentMark = prefs.model === m.slug || !prefs.model && m.isDefault ? " \u2705" : "";
        return `**#${idx + 1}** \`${m.slug}\`: ${m.name}${currentMark}`;
      });
      const buttons = models.slice(0, 6).map((m, idx) => ({
        label: `#${idx + 1} ${(m.shortName || m.name || m.slug).slice(0, 16)}`,
        type: prefs.model === m.slug ? "primary" : "default",
        value: {
          action: "reins_select_model",
          chat_id: chatId,
          harness: provider.instanceId,
          model: m.slug,
          effort: prefs.effort ?? ""
        }
      }));
      buttons.push({
        label: "\u5237\u65B0\u6A21\u578B \xB7 Refresh",
        value: { action: "reins_refresh_models", chat_id: chatId, harness: provider.instanceId }
      });
      return buildCardV2({
        title: `Models \xB7 ${provider.displayName || provider.instanceId}`,
        subtitle: `Current: ${prefs.model || "default"}${prefs.effort ? ` (${prefs.effort})` : ""}`,
        bodyMd: lines.length > 0 ? lines.join("\n") : "\u8BE5 Provider \u6682\u672A\u5217\u51FA\u6A21\u578B\uFF0C\u53EF\u76F4\u63A5 `/model <slug>` \u6307\u5B9A\u3002",
        color: "blue",
        buttons
      });
    };
    const buildModeCard = (chatId, currentMode) => {
      const modes = [
        { id: "full-access", label: "Full Access (\u81EA\u52A8\u6267\u884C)", desc: "\u65E0\u9700\u9010\u6761\u5BA1\u6279\u5DE5\u5177\u8C03\u7528" },
        {
          id: "auto-accept-edits",
          label: "Auto-Accept Edits",
          desc: "\u81EA\u52A8\u6279\u51C6\u6587\u4EF6\u4FEE\u6539\uFF0C\u5371\u9669\u547D\u4EE4\u4ECD\u8BE2\u95EE"
        },
        {
          id: "approval-required",
          label: "Approval Required (HITL)",
          desc: "\u5173\u952E\u5DE5\u5177\u6267\u884C\u9700\u98DE\u4E66\u5361\u7247\u5BA1\u6279"
        }
      ];
      return buildCardV2({
        title: "Execution Mode \xB7 \u6743\u9650\u6A21\u5F0F",
        subtitle: `Current: ${currentMode}`,
        bodyMd: modes.map((m) => `- \`${m.id}\`${m.id === currentMode ? " \u2705" : ""}: ${m.desc}`).join("\n"),
        color: "blue",
        buttons: modes.map((m) => ({
          label: m.label,
          type: m.id === currentMode ? "primary" : "default",
          value: { action: "reins_select_mode", chat_id: chatId, mode: m.id }
        }))
      });
    };
    const ensureProjectGroup = async (api, originChatId, projectIdOrQuery) => {
      const project = await bridge.resolveProject(projectIdOrQuery);
      const existingChatId = await store.getFeishuState("project_chats", project.projectId);
      if (existingChatId) {
        const check = await api.getChatStatus(existingChatId);
        if (check.active) {
          return { chatId: existingChatId, projectTitle: project.title };
        }
      }
      const openId = await store.getFeishuState("last_user_open_id", "owner");
      const newChatId = await api.createProjectGroup(`Reins \xB7 ${project.title}`, openId ?? void 0);
      await store.setFeishuState("project_chats", project.projectId, newChatId);
      await updateChatPrefs(newChatId, {
        projectId: project.projectId,
        dedicatedGroup: true
      });
      const threads = await bridge.listThreads(project.projectId);
      const recent = threads.slice(0, 4);
      store.setFeishuState(
        "chat_list_cache",
        newChatId,
        recent.map((t) => t.id)
      );
      const buttons = recent.map((t, idx) => ({
        label: `\u7ED1\u5B9A\u4F1A\u8BDD #${idx + 1}`,
        value: {
          action: "reins_bind_session",
          chat_id: newChatId,
          session_id: t.id,
          harness: "",
          scope: project.projectId,
          title: t.title
        }
      }));
      buttons.push({
        label: "\u67E5\u770B/\u5207\u6362\u6A21\u578B \xB7 Models",
        value: { action: "reins_open_models", chat_id: newChatId, harness: "" }
      });
      const welcomeCard = buildCardV2({
        title: `Project \xB7 ${project.title}`,
        subtitle: project.workspaceRoot,
        bodyMd: [
          `\u4E13\u5C5E\u9879\u76EE\u7FA4\u5DF2\u5C31\u7EEA\uFF01\u5728\u6B64\u7FA4\u4E2D\u53D1\u9001\u6D88\u606F\u65E0\u9700 \`@bot\`\uFF0C\u5C06\u81EA\u52A8\u8DEF\u7531\u81F3\u9879\u76EE **${project.title}**\u3002`,
          recent.length > 0 ? `
**\u6700\u8FD1\u4F1A\u8BDD**\uFF1A
${recent.map((t, i) => `#${i + 1} \`${t.id.slice(0, 14)}\` ${t.title}`).join("\n")}` : ""
        ].join("\n"),
        color: "green",
        buttons
      });
      await api.replyCard(newChatId, void 0, welcomeCard).catch(() => void 0);
      if (originChatId !== newChatId) {
        await api.replyCard(
          originChatId,
          void 0,
          buildCardV2({
            title: `\u9879\u76EE\u7FA4\u5DF2\u5C31\u7EEA \xB7 ${project.title}`,
            bodyMd: `\u7FA4 ID: \`${newChatId}\`
\u5DF2\u81EA\u52A8\u7ED1\u5B9A\u9879\u76EE \`${project.workspaceRoot}\`\u3002`,
            color: "green"
          })
        ).catch(() => void 0);
      }
      return { chatId: newChatId, projectTitle: project.title };
    };
    const watchThreadRun = (opts) => {
      const watcherKey = `${opts.chatId}:${opts.threadId}`;
      const existing = activeWatchers.get(watcherKey);
      if (existing) {
        existing.cancel();
        void opts.api.patchCard(
          existing.cardMessageId,
          buildCardV2({
            title: `Merged \xB7 ${existing.provider}`,
            bodyMd: "\u5DF2\u6709\u65B0\u6D88\u606F\u63A5\u7BA1\u6B64\u4F1A\u8BDD\u7684\u8F93\u51FA\u6D41\u3002",
            color: "neutral"
          })
        ).catch(() => void 0);
      }
      const watcherId = makeId("watch");
      let stopped = false;
      let lastText = "";
      let toolCount = 0;
      let lastPatchedAt = 0;
      let lastActivityAt = Date.now();
      let waitingApproval = false;
      let currentRunId = opts.runId;
      let settled = false;
      const seenRequests = /* @__PURE__ */ new Set();
      const abortController = new AbortController();
      let unsubDomain = null;
      const cancel = () => {
        if (stopped) return;
        stopped = true;
        abortController.abort();
        clearInterval(periodicTimer);
        unsubDomain?.();
        unsubDomain = null;
        if (activeWatchers.get(watcherKey)?.id === watcherId) {
          activeWatchers.delete(watcherKey);
        }
      };
      activeWatchers.set(watcherKey, {
        id: watcherId,
        chatId: opts.chatId,
        threadId: opts.threadId,
        cardMessageId: opts.cardMessageId,
        provider: opts.provider,
        cancel
      });
      const handleRuntimeRequest = async (requestId, kind, title, bodyMd, questions) => {
        if (seenRequests.has(requestId) || stopped) return;
        seenRequests.add(requestId);
        waitingApproval = true;
        lastActivityAt = Date.now();
        if (kind === "user_input" && questions && questions.length > 0) {
          const state = {
            approvalId: requestId,
            threadId: opts.threadId,
            chatId: opts.chatId,
            messageId: "",
            questions,
            answers: {},
            multiDrafts: {},
            createdAt: Date.now()
          };
          const sentId2 = await opts.api.replyCard(opts.chatId, opts.cardMessageId || void 0, buildQuestionCard(state, false)).catch(() => "");
          const fullState = { ...state, messageId: sentId2 };
          pendingQuestions.set(requestId, fullState);
          chatActiveQuestion.set(opts.chatId, requestId);
          return;
        }
        const approvalCard = buildCardV2({
          title: `\u9700\u8981\u5BA1\u6279 \xB7 ${title}`,
          subtitle: `Thread ${opts.threadId.slice(0, 12)}`,
          bodyMd,
          color: "orange",
          approval: { approvalId: requestId }
        });
        const sentId = await opts.api.replyCard(opts.chatId, opts.cardMessageId || void 0, approvalCard).catch(() => "");
        pendingApprovals.set(requestId, {
          requestId,
          threadId: opts.threadId,
          chatId: opts.chatId,
          cardMessageId: sentId,
          title
        });
      };
      const finalizeRun = async (status) => {
        if (settled || stopped) return;
        settled = true;
        cancel();
        const projection = await bridge.getThreadProjection(opts.threadId).catch(
          () => null
        );
        const finalAssistant = projection ? [...projection.messages].reverse().find((m) => m.role === "assistant" && m.text.trim().length > 0)?.text ?? lastText : lastText;
        const outputText = finalAssistant.trim() || `(Run ${status})`;
        if (opts.reviewMeta?.isReviewStage) {
          const reviewRunId = currentRunId || makeId("rev");
          reviewRecords.set(reviewRunId, {
            reviewRunId,
            chatId: opts.chatId,
            writerProvider: opts.reviewMeta.writerProvider,
            writerThreadId: opts.reviewMeta.writerThreadId,
            reviewerProvider: opts.provider,
            reviewThreadId: opts.threadId,
            projectId: opts.projectId,
            reviewOutput: outputText,
            createdAt: Date.now()
          });
          if (reviewRecords.size > 128) {
            const oldest = [...reviewRecords.keys()].slice(0, reviewRecords.size - 96);
            for (const k of oldest) reviewRecords.delete(k);
          }
          const changesRequested = /CHANGES_REQUESTED/i.test(outputText);
          const chunks2 = chunkMarkdownSafe(outputText, 3200);
          await opts.api.patchCard(
            opts.cardMessageId,
            buildCardV2({
              title: `Review Complete \xB7 ${opts.provider}`,
              subtitle: changesRequested ? "Changes Requested" : "Review Passed",
              bodyMd: chunks2[0] ?? outputText,
              color: changesRequested ? "orange" : "green",
              buttons: [
                {
                  label: `\u4E00\u952E\u8BA9 ${opts.reviewMeta.writerProvider} \u4FEE\u590D`,
                  type: "primary",
                  value: {
                    action: "reins_apply_review_fix",
                    chat_id: opts.chatId,
                    review_run_id: reviewRunId
                  }
                },
                {
                  label: "\u5FFD\u7565 / \u901A\u8FC7 \xB7 Dismiss",
                  value: {
                    action: "reins_dismiss_review",
                    chat_id: opts.chatId,
                    review_run_id: reviewRunId
                  }
                }
              ]
            })
          ).catch(() => void 0);
          return;
        }
        let deliveredDocs = [];
        if (status === "completed") {
          const deliveryChats = await resolveDeliveryChatIds(opts.chatId, opts.projectId);
          const userOpenId = await store.getFeishuState("last_user_open_id", "owner");
          deliveredDocs = await publishArtifactsToFeishu({
            api: opts.api,
            chatIds: deliveryChats,
            userOpenId: userOpenId ?? void 0,
            prompt: opts.prompt,
            outputText,
            workspaceRoot: opts.workspaceRoot
          }).catch(() => []);
          const livingToken = typeof opts.conn.config.living_doc_token === "string" ? opts.conn.config.living_doc_token.trim() : "";
          if (livingToken) {
            await appendLivingDoc(
              opts.api,
              livingToken,
              `${opts.provider} \xB7 ${opts.threadId.slice(0, 12)}`,
              outputText
            ).catch(() => void 0);
          }
        }
        const fallbackNotices = deliveredDocs.map((d) => d.fallbackNotice).filter((x) => Boolean(x));
        const fullBody = fallbackNotices.length > 0 ? `${outputText}

---
${fallbackNotices.join("\n")}` : outputText;
        const chunks = chunkMarkdownSafe(fullBody, 3200);
        const color = status === "completed" ? "green" : status === "cancelled" || status === "interrupted" ? "orange" : "red";
        const titlePrefix = opts.reviewMeta?.isFixStage ? "Fix Completed" : opts.stageLabel ? opts.stageLabel : status === "completed" ? "Completed" : status === "cancelled" || status === "interrupted" ? "Cancelled" : "Error";
        const buttons = [];
        for (const doc of deliveredDocs.slice(0, 4)) {
          if (doc.url) {
            buttons.push({
              label: `${doc.kind === "sheet" ? "\u{1F4CA}" : "\u{1F4C4}"} ${doc.title.slice(0, 18)}`,
              type: "primary",
              url: doc.url
            });
          }
        }
        if (status === "completed") {
          const providers = await bridge.listProviders(false);
          const revProvider = defaultReviewerFor(opts.provider, providers);
          buttons.push({
            label: `\u8BA9 ${revProvider} Review \u6539\u52A8`,
            value: {
              action: "reins_trigger_review",
              chat_id: opts.chatId,
              source_harness: opts.provider,
              source_session_id: opts.threadId,
              root_id: opts.projectId,
              reviewer_harness: revProvider
            }
          });
          if (!deliveredDocs.some((d) => d.url)) {
            buttons.push({
              label: "\u751F\u6210\u98DE\u4E66\u4E91\u6587\u6863",
              value: {
                action: "reins_export_feishu_doc",
                chat_id: opts.chatId,
                harness: opts.provider,
                session_id: opts.threadId,
                root_id: opts.projectId
              }
            });
          }
        }
        const firstTitle = `${titlePrefix} \xB7 ${opts.provider}${chunks.length > 1 ? ` (1/${chunks.length})` : ""}`;
        await opts.api.patchCard(
          opts.cardMessageId,
          buildCardV2({
            title: firstTitle,
            subtitle: `Thread ${opts.threadId.slice(0, 12)} \xB7 ${toolCount} tool(s)`,
            bodyMd: chunks[0] ?? outputText,
            color,
            buttons
          })
        ).catch(() => void 0);
        for (let i = 1; i < chunks.length; i += 1) {
          const replyMid = await opts.api.replyCard(
            opts.chatId,
            opts.cardMessageId,
            buildCardV2({
              title: `${titlePrefix} \xB7 ${opts.provider} (${i + 1}/${chunks.length})`,
              bodyMd: chunks[i],
              color
            })
          ).catch(() => "");
          if (replyMid) {
            await bindSession({
              replyMsgId: replyMid,
              chatId: opts.chatId,
              binding: {
                threadId: opts.threadId,
                providerInstanceId: opts.provider,
                projectId: opts.projectId
              }
            });
          }
        }
        if (status === "completed" && opts.autoReview && !opts.reviewMeta?.isReviewStage) {
          await triggerReviewForThread(
            opts.conn,
            opts.api,
            opts.chatId,
            opts.threadId,
            opts.provider,
            opts.projectId,
            void 0,
            opts.cardMessageId
          );
        }
      };
      const periodicTimer = setInterval(() => {
        if (stopped || settled) return;
        const now = Date.now();
        const stallThreshold = waitingApproval ? APPROVAL_STALL_MS : IDLE_STALL_MS;
        if (now - lastActivityAt > stallThreshold) {
          stopped = true;
          clearInterval(periodicTimer);
          void opts.api.patchCard(
            opts.cardMessageId,
            buildCardV2({
              title: `Stalled \xB7 ${opts.provider}`,
              subtitle: `Thread ${opts.threadId.slice(0, 12)}`,
              bodyMd: lastText ? `${lastText.slice(-1800)}

\u26A0\uFE0F \u957F\u65F6\u95F4\u65E0\u65B0\u4E8B\u4EF6\uFF0C\u53EF\u80FD\u6B63\u5728\u7B49\u5F85\u54CD\u5E94\u6216\u5DF2\u4E2D\u65AD\u3002` : "\u26A0\uFE0F \u957F\u65F6\u95F4\u65E0\u65B0\u4E8B\u4EF6\uFF0C\u53EF\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u540C\u6B65\u3001\u7EE7\u7EED\u6216\u505C\u6B62\u3002",
              color: "orange",
              buttons: [
                {
                  label: "Sync \xB7 \u540C\u6B65",
                  type: "primary",
                  value: {
                    action: "reins_sync_session",
                    chat_id: opts.chatId,
                    session_id: opts.threadId,
                    harness: opts.provider,
                    root_id: opts.projectId
                  }
                },
                {
                  label: "Resume \xB7 \u7EE7\u7EED",
                  value: {
                    action: "reins_resume_session",
                    chat_id: opts.chatId,
                    session_id: opts.threadId,
                    harness: opts.provider,
                    root_id: opts.projectId
                  }
                },
                {
                  label: "Stop \xB7 \u505C\u6B62",
                  type: "danger",
                  value: {
                    action: "reins_stop_session",
                    chat_id: opts.chatId,
                    session_id: opts.threadId,
                    run_id: currentRunId ?? ""
                  }
                }
              ]
            })
          ).catch(() => void 0);
          return;
        }
        if (now - lastPatchedAt >= STREAM_PATCH_THROTTLE_MS && (lastText || toolCount > 0)) {
          lastPatchedAt = now;
          const preview = lastText ? chunkMarkdownSafe(lastText, 2800).at(-1) ?? lastText : `\u2699\uFE0F \u6B63\u5728\u6267\u884C\u4E2D \xB7 \u5DF2\u8C03\u7528 ${toolCount} \u4E2A\u5DE5\u5177`;
          void opts.api.patchCard(
            opts.cardMessageId,
            buildCardV2({
              title: `${lastText ? "Streaming" : "Running"} \xB7 ${opts.provider}`,
              subtitle: `Thread ${opts.threadId.slice(0, 12)} \xB7 ${toolCount} tool(s)`,
              bodyMd: preview,
              color: "blue"
            })
          ).catch(() => void 0);
        }
      }, 2e3);
      void bridge.watchThread(opts.threadId).catch(() => void 0);
      const handleDomainEvent = async (event) => {
        if (event.threadId !== opts.threadId || stopped || settled) return;
        lastActivityAt = Date.now();
        const payload = event.payload;
        if (event.type === "message.updated" && payload.role === "assistant") {
          const text = typeof payload.text === "string" ? payload.text : "";
          if (text.trim()) {
            lastText = text;
          }
        } else if (event.type === "turn-item.updated") {
          const itemType = typeof payload.type === "string" ? payload.type : "";
          if (itemType === "assistant_message") {
            const text = typeof payload.text === "string" ? payload.text : "";
            if (text.trim()) {
              lastText = text;
            }
          } else if (itemType === "command_execution" || itemType === "file_change" || itemType === "web_search" || itemType === "file_search") {
            toolCount += 1;
          } else if (itemType === "approval_request") {
            const reqId = String(payload.requestId ?? "");
            const reqKind = String(payload.requestKind ?? "approval");
            const promptText = typeof payload.prompt === "string" && payload.prompt || typeof payload.reason === "string" && payload.reason || "\u8BF7\u786E\u8BA4\u662F\u5426\u5141\u8BB8\u8BE5\u5DE5\u5177\u8C03\u7528\u3002";
            await handleRuntimeRequest(reqId, reqKind, reqKind, promptText);
          } else if (itemType === "user_input_request") {
            const reqId = String(payload.requestId ?? "");
            const questions = Array.isArray(payload.questions) ? payload.questions : void 0;
            await handleRuntimeRequest(
              reqId,
              "user_input",
              "User Input",
              "\u8BF7\u56DE\u7B54\u4EE5\u4E0B\u95EE\u9898\u4EE5\u7EE7\u7EED\u6267\u884C\u3002",
              questions
            );
          }
        } else if (event.type === "runtime-request.updated") {
          const st = String(payload.status ?? "");
          if (st === "resolved" || st === "cancelled" || st === "expired") {
            waitingApproval = false;
          }
        } else if (event.type === "run.updated") {
          currentRunId = typeof payload.id === "string" ? payload.id : currentRunId;
          const st = String(payload.status ?? "");
          if (st === "completed" || st === "failed" || st === "cancelled" || st === "interrupted" || st === "rolled_back") {
            clearInterval(periodicTimer);
            unsubDomain?.();
            unsubDomain = null;
            if (activeWatchers.get(watcherKey)?.id === watcherId) {
              activeWatchers.delete(watcherKey);
            }
            await finalizeRun(st);
          }
        }
      };
      unsubDomain = bridge.onDomainEvent((event) => {
        void handleDomainEvent(event);
      });
    };
    const triggerReviewForThread = async (conn, api, chatId, writerThreadId, writerProvider, projectId, requestedReviewer, replyToMsgId) => {
      const projection = await bridge.getThreadProjection(writerThreadId);
      const project = await bridge.resolveProject(projectId);
      const providers = await bridge.listProviders(false);
      const reviewer = requestedReviewer || defaultReviewerFor(writerProvider, providers);
      const reviewPrompt = buildReviewHandoffPrompt({
        projection,
        workspaceRoot: project.workspaceRoot,
        writerProvider
      });
      const stageCardId = await api.replyCard(
        chatId,
        replyToMsgId,
        buildCardV2({
          title: `Stage 2/2 \xB7 Reviewing with ${reviewer}`,
          subtitle: `Reviewing ${writerProvider} (${writerThreadId.slice(0, 12)})`,
          bodyMd: "\u2699\uFE0F \u6B63\u5728\u8FDB\u884C\u53EA\u8BFB\u4EE3\u7801\u5BA1\u9605\u2026",
          color: "blue"
        })
      ).catch(() => "");
      const launched = await bridge.startOrContinueThread({
        projectId: project.projectId,
        title: `Review \xB7 ${projection.thread.title}`,
        prompt: reviewPrompt,
        requestedHarness: reviewer,
        runtimeMode: "approval-required",
        interactionMode: "plan"
      });
      watchThreadRun({
        conn,
        api,
        chatId,
        cardMessageId: stageCardId,
        threadId: launched.threadId,
        runId: launched.runId,
        projectId: launched.projectId,
        workspaceRoot: launched.workspaceRoot,
        provider: launched.providerInstanceId,
        prompt: reviewPrompt,
        reviewMeta: {
          writerProvider,
          writerThreadId,
          isReviewStage: true,
          isFixStage: false
        }
      });
    };
    const handleParsedMessage = async (conn, api, msg) => {
      if (msg.senderOpenId) {
        await store.setFeishuState("last_user_open_id", "owner", msg.senderOpenId);
      }
      const allowedRaw = typeof conn.config.allowed_chats === "string" ? conn.config.allowed_chats.trim() : "";
      if (allowedRaw) {
        const allowedSet = new Set(
          allowedRaw.split(",").map((s) => s.trim()).filter(Boolean)
        );
        if (!allowedSet.has(msg.chatId)) return;
      }
      const prefs = await getChatPrefs(msg.chatId);
      const extracted = extractIncomingContent(msg.msgType, msg.rawContent);
      const addressed = msg.chatType === "p2p" || Boolean(prefs.dedicatedGroup) || Boolean(msg.hasMentions) || extracted.mentioned;
      if (!addressed && !extracted.text.startsWith("/")) {
        return;
      }
      const activeQId = chatActiveQuestion.get(msg.chatId);
      if (activeQId && extracted.resources.length === 0 && extracted.text) {
        const qState = pendingQuestions.get(activeQId);
        if (qState) {
          const cleanLower = extracted.text.trim().toLowerCase();
          if (cleanLower === "clear" || cleanLower === "/clear" || cleanLower === "/new") {
            pendingQuestions.delete(activeQId);
            chatActiveQuestion.delete(msg.chatId);
            await bridge.dismissUserInput({ threadId: qState.threadId, requestId: qState.approvalId }).catch(() => void 0);
            await api.replyCard(
              msg.chatId,
              msg.messageId,
              buildCardV2({
                title: "\u5DF2\u53D6\u6D88\u5F85\u56DE\u7B54\u95EE\u9898",
                bodyMd: "\u53EF\u4EE5\u53D1\u9001\u65B0\u7684\u6307\u4EE4\u3002",
                color: "neutral"
              })
            );
            return;
          }
          const nextQuestion = qState.questions.find((q) => qState.answers[q.id] === void 0);
          if (nextQuestion) {
            const parsedAns = parseFreeTextQuestionAnswer(nextQuestion, extracted.text);
            if (parsedAns !== null) {
              const nextAnswers = { ...qState.answers, [nextQuestion.id]: parsedAns };
              const updated = { ...qState, answers: nextAnswers };
              const allDone = updated.questions.every((q) => updated.answers[q.id] !== void 0);
              pendingQuestions.set(activeQId, updated);
              if (updated.messageId) {
                await api.patchCard(updated.messageId, buildQuestionCard(updated, allDone)).catch(() => void 0);
              }
              if (allDone) {
                pendingQuestions.delete(activeQId);
                chatActiveQuestion.delete(msg.chatId);
                await bridge.respondToRuntimeRequest({
                  threadId: updated.threadId,
                  requestId: updated.approvalId,
                  answers: updated.answers
                }).catch(() => void 0);
              }
              return;
            }
          }
        }
      }
      const quoted = await lookupQuotedBinding(msg.parentId, msg.threadKey, msg.rootId);
      const defaultHarness = prefs.harness || conn.providerInstanceId || "codex";
      const plan = parseMessage(extracted.text, quoted, defaultHarness, addressed);
      if (plan.action === "help") {
        await api.replyCard(msg.chatId, msg.messageId, buildHelpCard(plan.harness, prefs));
        return;
      }
      if (plan.action === "hosts") {
        const providers = await bridge.listProviders(false);
        const projects = await bridge.listProjects();
        const lines = [
          `**Projects**: ${projects.length}`,
          `**Providers**: ${providers.filter((p) => p.enabled).map((p) => `\`${p.instanceId}\` (${p.status})`).join(", ") || "none"}`,
          `**Chat Project**: ${prefs.projectId || conn.projectId || "(first project)"}`,
          `**Chat Provider**: ${defaultHarness} \xB7 Model: ${prefs.model || "default"}`,
          `**Mode**: ${prefs.runtimeMode || "full-access"} \xB7 Auto-Review: ${prefs.autoReview ? "ON" : "OFF"}`
        ];
        await api.replyCard(
          msg.chatId,
          msg.messageId,
          buildCardV2({ title: "T3 Code Status", bodyMd: lines.join("\n"), color: "blue" })
        );
        return;
      }
      if (plan.action === "roots" || plan.action === "projects") {
        const card = await buildProjectsCard(msg.chatId);
        await api.replyCard(msg.chatId, msg.messageId, card);
        return;
      }
      if (plan.action === "project_group") {
        const rawArg = (plan.arg ?? "").trim();
        let target = rawArg;
        if (/^#\d+$/.test(rawArg)) {
          const idx = Number.parseInt(rawArg.slice(1), 10) - 1;
          const cached = await store.getFeishuState("chat_project_cache", msg.chatId);
          if (cached && cached[idx]) target = cached[idx];
        }
        await ensureProjectGroup(api, msg.chatId, target);
        return;
      }
      if (plan.action === "sync_projects") {
        const projects = await bridge.listProjects();
        const created = [];
        for (const proj of projects.slice(0, 6)) {
          const res = await ensureProjectGroup(api, msg.chatId, proj.projectId).catch(() => null);
          if (res) created.push(`- **${res.projectTitle}** (\`${res.chatId}\`)`);
        }
        await api.replyCard(
          msg.chatId,
          msg.messageId,
          buildCardV2({
            title: `\u5DF2\u540C\u6B65 ${created.length} \u4E2A\u9879\u76EE\u7FA4`,
            bodyMd: created.join("\n") || "\u672A\u521B\u5EFA\u65B0\u7FA4\u3002",
            color: "green"
          })
        );
        return;
      }
      if (plan.action === "bind_project" || plan.action === "cd") {
        const rawArg = (plan.arg ?? "").trim();
        let query = rawArg;
        if (/^#\d+$/.test(rawArg)) {
          const idx = Number.parseInt(rawArg.slice(1), 10) - 1;
          const cached = await store.getFeishuState("chat_project_cache", msg.chatId);
          if (cached && cached[idx]) query = cached[idx];
        }
        const proj = await bridge.resolveProject(query);
        await updateChatPrefs(msg.chatId, { projectId: proj.projectId });
        await api.replyCard(
          msg.chatId,
          msg.messageId,
          buildCardV2({
            title: `\u5DF2\u5207\u6362\u9879\u76EE \xB7 ${proj.title}`,
            bodyMd: `\`${proj.workspaceRoot}\``,
            color: "green"
          })
        );
        return;
      }
      if (plan.action === "use") {
        const selection = await bridge.resolveModelSelection({ requestedHarness: plan.harness });
        await updateChatPrefs(msg.chatId, { harness: selection.instanceId, model: void 0 });
        await api.replyCard(
          msg.chatId,
          msg.messageId,
          buildCardV2({
            title: `\u5DF2\u5207\u6362 Provider \xB7 ${selection.instanceId}`,
            bodyMd: `\u9ED8\u8BA4\u6A21\u578B\u5C06\u4F7F\u7528 \`${selection.model}\`\u3002`,
            color: "green"
          })
        );
        return;
      }
      if (plan.action === "models") {
        const card = await buildModelsCard(msg.chatId, plan.harness, Boolean(plan.refreshModels));
        await api.replyCard(msg.chatId, msg.messageId, card);
        return;
      }
      if (plan.action === "model") {
        const parts = (plan.arg ?? "").trim().split(/\s+/).filter(Boolean);
        const first = parts[0] ?? "";
        const effort = parts[1] ?? "";
        if (!first || first === "reset" || first === "default" || first === "auto") {
          await updateChatPrefs(msg.chatId, { model: void 0, effort: void 0 });
          await api.replyCard(
            msg.chatId,
            msg.messageId,
            buildCardV2({
              title: "\u5DF2\u91CD\u7F6E\u4E3A\u9ED8\u8BA4\u6A21\u578B",
              bodyMd: "\u4F7F\u7528 Provider \u9ED8\u8BA4\u6A21\u578B\u3002",
              color: "green"
            })
          );
          return;
        }
        let modelSlug = first;
        let nextHarness = prefs.harness;
        if (/^#\d+$/.test(first)) {
          const idx = Number.parseInt(first.slice(1), 10) - 1;
          const cached = store.getFeishuState(
            "chat_model_cache",
            msg.chatId
          );
          if (cached && cached.models[idx]) {
            modelSlug = cached.models[idx];
            nextHarness = cached.harness;
          }
        }
        await updateChatPrefs(msg.chatId, {
          ...nextHarness ? { harness: nextHarness } : {},
          model: modelSlug,
          ...effort ? { effort } : {}
        });
        await api.replyCard(
          msg.chatId,
          msg.messageId,
          buildCardV2({
            title: `\u5DF2\u5207\u6362\u6A21\u578B \xB7 ${modelSlug}`,
            bodyMd: effort ? `Reasoning effort: \`${effort}\`` : "\u5DF2\u4FDD\u5B58\u5230\u5F53\u524D\u4F1A\u8BDD\u3002",
            color: "green"
          })
        );
        return;
      }
      if (plan.action === "mode") {
        const arg = (plan.arg ?? "").trim().toLowerCase();
        if (!arg) {
          await api.replyCard(
            msg.chatId,
            msg.messageId,
            buildModeCard(msg.chatId, prefs.runtimeMode || "full-access")
          );
          return;
        }
        const nextMode = arg === "reset" || arg === "full" || arg === "full-access" ? "full-access" : arg.includes("edit") ? "auto-accept-edits" : "approval-required";
        await updateChatPrefs(msg.chatId, { runtimeMode: nextMode });
        await api.replyCard(msg.chatId, msg.messageId, buildModeCard(msg.chatId, nextMode));
        return;
      }
      if (plan.action === "quota") {
        const providers = await bridge.listProviders(Boolean(plan.refreshQuota));
        const lines = providers.filter((p) => p.enabled).map(
          (p) => `- **${p.displayName || p.instanceId}**: \`${p.status}\` (${p.auth?.label ?? "configured"})`
        );
        await api.replyCard(
          msg.chatId,
          msg.messageId,
          buildCardV2({
            title: "Provider Status & Auth",
            bodyMd: lines.join("\n") || "\u6682\u65E0\u542F\u7528\u4E2D\u7684 Provider\u3002",
            color: "blue",
            buttons: [
              {
                label: "Refresh \xB7 \u5237\u65B0",
                value: { action: "reins_refresh_quota", chat_id: msg.chatId, harness: plan.harness }
              }
            ]
          })
        );
        return;
      }
      if (plan.action === "autoreview") {
        const arg = (plan.arg ?? "").trim().toLowerCase();
        const next = arg === "on" ? true : arg === "off" || arg === "reset" ? false : !prefs.autoReview;
        await updateChatPrefs(msg.chatId, { autoReview: next });
        await api.replyCard(
          msg.chatId,
          msg.messageId,
          buildCardV2({
            title: `Auto-Review \xB7 ${next ? "\u5DF2\u5F00\u542F" : "\u5DF2\u5173\u95ED"}`,
            bodyMd: next ? "Stage 1 \u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u89E6\u53D1\u8DE8 Provider \u53EA\u8BFB\u4EE3\u7801\u5BA1\u9605\uFF08Stage 2\uFF09\u3002" : "\u5DF2\u6062\u590D\u5355\u9636\u6BB5\u6267\u884C\u6A21\u5F0F\u3002",
            color: next ? "green" : "neutral",
            buttons: [
              {
                label: next ? "\u5173\u95ED Auto-Review" : "\u5F00\u542F Auto-Review",
                value: { action: "reins_toggle_autoreview", chat_id: msg.chatId }
              }
            ]
          })
        );
        return;
      }
      if (plan.action === "sessions") {
        const targetProjId = prefs.projectId || conn.projectId || null;
        const threads = await bridge.listThreads(targetProjId);
        const slice = threads.slice(0, 10);
        store.setFeishuState(
          "chat_list_cache",
          msg.chatId,
          slice.map((t) => t.id)
        );
        const lines = slice.map(
          (t, idx) => `**#${idx + 1}** \`${t.id.slice(0, 14)}\`: ${t.title}${prefs.pinnedThreadId === t.id ? " \u{1F4CC}" : ""}`
        );
        await api.replyCard(
          msg.chatId,
          msg.messageId,
          buildCardV2({
            title: `Threads \xB7 ${slice.length} \u4E2A\u6700\u8FD1\u4F1A\u8BDD`,
            subtitle: "\u56DE\u590D `#1 <\u6D88\u606F>` \u53EF\u76F4\u63A5\u8FFD\u95EE\u5BF9\u5E94\u4F1A\u8BDD",
            bodyMd: lines.join("\n") || "\u6682\u65E0\u4F1A\u8BDD\u3002",
            color: "blue"
          })
        );
        return;
      }
      if (plan.action === "clear") {
        await updateChatPrefs(msg.chatId, { pinnedThreadId: void 0 });
        await api.replyCard(
          msg.chatId,
          msg.messageId,
          buildCardV2({
            title: "\u5DF2\u6E05\u9664\u4F1A\u8BDD\u56FA\u5B9A",
            bodyMd: "\u4E0B\u4E00\u6761\u6D88\u606F\u5C06\u521B\u5EFA\u65B0\u7EBF\u7A0B\u3002",
            color: "neutral"
          })
        );
        return;
      }
      if (plan.action === "sync_session") {
        const last = await store.getFeishuState("chat_last_thread", msg.chatId);
        const targetTid = quoted?.threadId || prefs.pinnedThreadId || last?.threadId;
        if (!targetTid) {
          await api.replyCard(
            msg.chatId,
            msg.messageId,
            buildCardV2({
              title: "\u65E0\u53EF\u540C\u6B65\u4F1A\u8BDD",
              bodyMd: "\u5F53\u524D\u7FA4\u804A\u6682\u65E0\u5386\u53F2\u7EBF\u7A0B\u3002",
              color: "neutral"
            })
          );
          return;
        }
        const proj = await bridge.getThreadProjection(targetTid);
        const latestRun = proj.runs.toSorted((a, b) => b.ordinal - a.ordinal)[0];
        const latestMsg = [...proj.messages].reverse().find((m) => m.role === "assistant")?.text ?? "(\u65E0\u8F93\u51FA)";
        const chunks = chunkMarkdownSafe(latestMsg, 3200);
        await api.replyCard(
          msg.chatId,
          msg.messageId,
          buildCardV2({
            title: `Sync \xB7 ${proj.thread.title}`,
            subtitle: `Status: ${latestRun?.status ?? "idle"}`,
            bodyMd: chunks[0] ?? latestMsg,
            color: "blue"
          })
        );
        return;
      }
      if (plan.action === "review_last") {
        const last = await store.getFeishuState("chat_last_thread", msg.chatId);
        const targetTid = quoted?.threadId || prefs.pinnedThreadId || last?.threadId;
        if (!targetTid) {
          await api.replyCard(
            msg.chatId,
            msg.messageId,
            buildCardV2({
              title: "\u65E0\u53EF\u5BA1\u9605\u4F1A\u8BDD",
              bodyMd: "\u8BF7\u5148\u6267\u884C\u4E00\u4E2A\u4EFB\u52A1\u6216\u5F15\u7528\u5BF9\u5E94\u5361\u7247\u3002",
              color: "orange"
            })
          );
          return;
        }
        await triggerReviewForThread(
          conn,
          api,
          msg.chatId,
          targetTid,
          last?.providerInstanceId || defaultHarness,
          last?.projectId || prefs.projectId || conn.projectId || "",
          plan.targetHarness,
          msg.messageId
        );
        return;
      }
      if (plan.action === "export_doc") {
        const last = await store.getFeishuState("chat_last_thread", msg.chatId);
        const targetTid = quoted?.threadId || prefs.pinnedThreadId || last?.threadId;
        if (!targetTid) {
          await api.replyCard(
            msg.chatId,
            msg.messageId,
            buildCardV2({
              title: "\u65E0\u53EF\u5BFC\u51FA\u5185\u5BB9",
              bodyMd: "\u8BF7\u5F15\u7528\u6D88\u606F\u6216\u5148\u8FD0\u884C\u4E00\u6B21\u4F1A\u8BDD\u3002",
              color: "orange"
            })
          );
          return;
        }
        const proj = await bridge.getThreadProjection(targetTid);
        const project = await bridge.resolveProject(proj.thread.projectId);
        const content = proj.messages.filter((m) => m.role === "assistant" && m.text.trim()).slice(-2).map((m) => m.text).join("\n\n---\n\n");
        const userOpenId = await store.getFeishuState("last_user_open_id", "owner");
        const delivered = await publishArtifactsToFeishu({
          api,
          chatIds: await resolveDeliveryChatIds(msg.chatId, project.projectId),
          userOpenId: userOpenId ?? void 0,
          prompt: plan.arg || "\u5BFC\u51FA\u98DE\u4E66\u6587\u6863",
          outputText: content || "(empty)",
          workspaceRoot: project.workspaceRoot,
          explicitTitle: plan.arg || proj.thread.title,
          forcePublish: true
        });
        const buttons = delivered.filter(
          (d) => typeof d.url === "string" && d.url.length > 0
        ).map((d) => ({
          label: `${d.kind === "sheet" ? "\u{1F4CA}" : "\u{1F4C4}"} ${d.title.slice(0, 18)}`,
          type: "primary",
          url: d.url
        }));
        await api.replyCard(
          msg.chatId,
          msg.messageId,
          buildCardV2({
            title: "\u98DE\u4E66\u6587\u6863\u5BFC\u51FA\u7ED3\u679C",
            bodyMd: delivered.map(
              (d) => `- **${d.title}**${d.url ? `: ${d.url}` : ""}${d.fallbackNotice ? `
  ${d.fallbackNotice}` : ""}`
            ).join("\n") || "\u672A\u751F\u6210\u6587\u6863\u3002",
            color: buttons.length > 0 ? "green" : "orange",
            buttons
          })
        );
        return;
      }
      const rawAttachments = [];
      for (const res of extracted.resources) {
        const downloaded = await api.downloadMessageResource(msg.messageId, res.key, res.type, res.name).catch(() => null);
        if (downloaded) {
          rawAttachments.push({
            name: downloaded.fileName,
            mimeType: downloaded.mimeType,
            bytes: downloaded.bytes,
            isImage: res.type === "image" || downloaded.mimeType.startsWith("image/")
          });
        }
      }
      let promptText = plan.prompt.trim();
      if (!promptText && rawAttachments.length > 0) {
        promptText = "Please inspect the attached image/file.";
      }
      if (!promptText) {
        await api.replyCard(msg.chatId, msg.messageId, buildHelpCard(plan.harness, prefs));
        return;
      }
      let continueThreadId = null;
      if (plan.mode === "continue_quoted" && plan.sessionId) {
        continueThreadId = plan.sessionId;
      } else if (plan.mode === "continue_index" && plan.sessionIndex) {
        const cached = await store.getFeishuState("chat_list_cache", msg.chatId);
        continueThreadId = cached?.[plan.sessionIndex - 1] ?? null;
      } else if (plan.mode === "continue_id" && plan.sessionId) {
        const threads = await bridge.listThreads(prefs.projectId || conn.projectId || null);
        continueThreadId = threads.find((t) => t.id === plan.sessionId || t.id.startsWith(plan.sessionId))?.id ?? plan.sessionId;
      } else if (plan.mode === "continue_last") {
        const last = await store.getFeishuState("chat_last_thread", msg.chatId);
        continueThreadId = last?.threadId ?? null;
      } else if (plan.mode === "new" && !plan.explicitNew && prefs.pinnedThreadId) {
        continueThreadId = prefs.pinnedThreadId;
      }
      let effectiveHarness = plan.harness;
      if (plan.action === "handoff" && plan.targetHarness) {
        effectiveHarness = plan.targetHarness;
        continueThreadId = null;
      }
      const mentions = extractWorkspaceMentions(promptText);
      if (mentions.length > 0) {
        promptText = `${promptText}

[Referenced workspace paths: ${mentions.join(", ")}]`;
      }
      promptText = injectFeishuDeliveryPrompt(promptText);
      const targetProjectId = prefs.projectId || conn.projectId || null;
      const targetModel = prefs.model || conn.model || null;
      const autoReview = Boolean(plan.autoReview || prefs.autoReview);
      const cardMessageId = await api.replyCard(
        msg.chatId,
        msg.messageId,
        buildCardV2({
          title: `${autoReview ? "Stage 1/2 \xB7 " : ""}Running \xB7 ${effectiveHarness}`,
          subtitle: continueThreadId ? `Thread ${continueThreadId.slice(0, 12)}` : "New Thread",
          bodyMd: "\u2699\uFE0F \u5DF2\u63D0\u4EA4\u4EFB\u52A1\uFF0C\u6B63\u5728\u7B49\u5F85\u6267\u884C\u8F93\u51FA\u2026",
          color: "blue"
        })
      );
      const launched = await bridge.startOrContinueThread({
        projectId: targetProjectId,
        threadId: continueThreadId,
        prompt: promptText,
        rawAttachments,
        requestedHarness: effectiveHarness,
        requestedModel: targetModel,
        effort: prefs.effort ?? null,
        runtimeMode: prefs.runtimeMode ?? "full-access"
      });
      await bindSession({
        msgId: msg.messageId,
        replyMsgId: cardMessageId,
        rootId: msg.rootId,
        threadKey: msg.threadKey,
        chatId: msg.chatId,
        binding: {
          threadId: launched.threadId,
          providerInstanceId: launched.providerInstanceId,
          projectId: launched.projectId
        }
      });
      watchThreadRun({
        conn,
        api,
        chatId: msg.chatId,
        cardMessageId,
        threadId: launched.threadId,
        runId: launched.runId,
        projectId: launched.projectId,
        workspaceRoot: launched.workspaceRoot,
        provider: launched.providerInstanceId,
        prompt: promptText,
        stageLabel: autoReview ? "Stage 1/2 Completed" : void 0,
        autoReview
      });
    };
    const handleCardAction = async (conn, api, payload) => {
      const actionObj = payload.action ?? {};
      const val = actionObj.value ?? {};
      const actionName = String(val.action ?? "");
      const chatId = String(val.chat_id ?? "") || String(payload.context?.open_chat_id ?? "");
      const approvalId = String(val.approval_id ?? "");
      if (actionName === "reins_approve" || approvalId && !actionName.startsWith("reins_answer_question")) {
        const meta = pendingApprovals.get(approvalId);
        const approved = val.approved !== false;
        const decision = val.decision ?? (approved ? "accept" : "decline");
        if (meta) {
          pendingApprovals.delete(approvalId);
          await bridge.respondToRuntimeRequest({
            threadId: meta.threadId,
            requestId: approvalId,
            decision
          }).catch(() => void 0);
        }
        const card = buildCardV2({
          title: approved ? `Approved \xB7 ${decision}` : "Denied \xB7 Declined",
          bodyMd: meta ? `\u5DE5\u5177\u6743\u9650\u8BF7\u6C42\uFF08${meta.title}\uFF09\u5DF2\u5904\u7406\u3002` : "\u5DF2\u5904\u7406\u5BA1\u6279\u8BF7\u6C42\u3002",
          color: approved ? "green" : "red"
        });
        return buildCallbackResult(
          approved ? "success" : "warning",
          approved ? "\u5DF2\u6279\u51C6" : "\u5DF2\u62D2\u7EDD",
          card
        );
      }
      if (actionName === "reins_answer_question") {
        const qState = pendingQuestions.get(approvalId);
        if (!qState) {
          return buildCallbackResult("info", "\u8BE5\u95EE\u9898\u5DF2\u5B8C\u6210\u6216\u5DF2\u8FC7\u671F");
        }
        let nextState = qState;
        if (val.use_recommended === true) {
          const nextAnswers = { ...qState.answers };
          for (const q of qState.questions) {
            if (nextAnswers[q.id] !== void 0) continue;
            const first = q.options[0];
            const chosen = first ? first.value ?? first.label : "";
            nextAnswers[q.id] = q.multiSelect ? chosen ? [chosen] : [] : chosen;
          }
          nextState = { ...qState, answers: nextAnswers };
        } else {
          const qIndex = Number(val.q_index ?? 0);
          const question = qState.questions[qIndex];
          if (!question) {
            return buildCallbackResult("warning", "\u95EE\u9898\u7D22\u5F15\u65E0\u6548");
          }
          if (question.multiSelect) {
            if (val.submit_multi === true) {
              const pickedIndices = qState.multiDrafts[qIndex] ?? [];
              const chosen = pickedIndices.map((idx) => question.options[idx]).filter(Boolean).map((o) => o.value ?? o.label);
              nextState = {
                ...qState,
                answers: { ...qState.answers, [question.id]: chosen }
              };
            } else {
              const optIdx = Number(val.opt_index ?? -1);
              const cur = new Set(qState.multiDrafts[qIndex] ?? []);
              if (cur.has(optIdx)) cur.delete(optIdx);
              else if (optIdx >= 0) cur.add(optIdx);
              nextState = {
                ...qState,
                multiDrafts: { ...qState.multiDrafts, [qIndex]: [...cur].sort((a, b) => a - b) }
              };
              pendingQuestions.set(approvalId, nextState);
              return buildCallbackResult("info", "\u5DF2\u66F4\u65B0\u9009\u62E9", buildQuestionCard(nextState, false));
            }
          } else {
            const optIdx = Number(val.opt_index ?? 0);
            const opt = question.options[optIdx];
            const answerVal = typeof val.custom_text === "string" ? val.custom_text : opt ? opt.value ?? opt.label : "";
            nextState = {
              ...qState,
              answers: { ...qState.answers, [question.id]: answerVal }
            };
          }
        }
        const allDone = nextState.questions.every((q) => nextState.answers[q.id] !== void 0);
        pendingQuestions.set(approvalId, nextState);
        if (allDone) {
          pendingQuestions.delete(approvalId);
          chatActiveQuestion.delete(nextState.chatId);
          await bridge.respondToRuntimeRequest({
            threadId: nextState.threadId,
            requestId: nextState.approvalId,
            answers: nextState.answers
          }).catch(() => void 0);
        }
        return buildCallbackResult(
          allDone ? "success" : "info",
          allDone ? "\u5DF2\u63D0\u4EA4\u5168\u90E8\u56DE\u7B54" : "\u5DF2\u8BB0\u5F55\uFF0C\u8BF7\u7EE7\u7EED\u4E0B\u4E00\u9898",
          buildQuestionCard(nextState, allDone)
        );
      }
      if (actionName === "reins_select_model" && chatId) {
        const harness = String(val.harness ?? "");
        const model = String(val.model ?? "");
        const effort = String(val.effort ?? "");
        await updateChatPrefs(chatId, {
          ...harness ? { harness } : {},
          ...model ? { model } : {},
          ...effort ? { effort } : {}
        });
        const card = buildCardV2({
          title: `\u5DF2\u5207\u6362\u6A21\u578B \xB7 ${model}`,
          bodyMd: `Provider: \`${harness || "default"}\``,
          color: "green"
        });
        return buildCallbackResult("success", `\u5DF2\u5207\u6362\u81F3 ${model}`, card);
      }
      if (actionName === "reins_select_mode" && chatId) {
        const mode = String(val.mode ?? "full-access");
        await updateChatPrefs(chatId, { runtimeMode: mode });
        return buildCallbackResult("success", `\u6A21\u5F0F\u5DF2\u5207\u6362\u4E3A ${mode}`, buildModeCard(chatId, mode));
      }
      if (actionName === "reins_open_projects" && chatId) {
        const card = await buildProjectsCard(chatId);
        return buildCallbackResult("info", "\u5DF2\u5237\u65B0\u9879\u76EE\u5217\u8868", card);
      }
      if ((actionName === "reins_open_models" || actionName === "reins_refresh_models") && chatId) {
        const card = await buildModelsCard(
          chatId,
          String(val.harness ?? ""),
          actionName === "reins_refresh_models"
        );
        return buildCallbackResult("info", "\u6A21\u578B\u5217\u8868\u5DF2\u66F4\u65B0", card);
      }
      if (actionName === "reins_refresh_quota") {
        const providers = await bridge.listProviders(true);
        const card = buildCardV2({
          title: "Provider Status & Auth (Refreshed)",
          bodyMd: providers.filter((p) => p.enabled).map((p) => `- **${p.displayName || p.instanceId}**: \`${p.status}\``).join("\n") || "\u65E0\u542F\u7528 Provider",
          color: "blue"
        });
        return buildCallbackResult("success", "\u5DF2\u5237\u65B0", card);
      }
      if (actionName === "reins_open_project_group" && chatId) {
        const projectKey = String(val.project_key ?? "");
        void ensureProjectGroup(api, chatId, projectKey).catch(() => void 0);
        return buildCallbackResult("info", "\u6B63\u5728\u521B\u5EFA/\u6253\u5F00\u9879\u76EE\u4E13\u5C5E\u7FA4\u2026");
      }
      if (actionName === "reins_sync_project_groups" && chatId) {
        void (async () => {
          const projects = await bridge.listProjects();
          for (const p of projects.slice(0, 6)) {
            await ensureProjectGroup(api, chatId, p.projectId).catch(() => void 0);
          }
        })();
        return buildCallbackResult("info", "\u6B63\u5728\u540E\u53F0\u6279\u91CF\u5EFA\u7FA4\u2026");
      }
      if (actionName === "reins_bind_session" && chatId) {
        const sid = String(val.session_id ?? "");
        const title = String(val.title ?? sid.slice(0, 12));
        await updateChatPrefs(chatId, { pinnedThreadId: sid });
        return buildCallbackResult(
          "success",
          `\u5DF2\u56FA\u5B9A\u4F1A\u8BDD ${title}`,
          buildCardV2({
            title: `Pinned \xB7 ${title}`,
            bodyMd: `\u540E\u7EED\u6D88\u606F\u5C06\u9ED8\u8BA4\u7EED\u63A5\u7EBF\u7A0B \`${sid}\`\u3002\u53D1\u9001 \`/clear\` \u53EF\u89E3\u9664\u56FA\u5B9A\u3002`,
            color: "green"
          })
        );
      }
      if (actionName === "reins_toggle_autoreview" && chatId) {
        const prefs = await getChatPrefs(chatId);
        const next = !prefs.autoReview;
        await updateChatPrefs(chatId, { autoReview: next });
        return buildCallbackResult(
          "success",
          next ? "\u5DF2\u5F00\u542F Auto-Review" : "\u5DF2\u5173\u95ED Auto-Review",
          buildHelpCard(prefs.harness || conn.providerInstanceId || "codex", {
            ...prefs,
            autoReview: next
          })
        );
      }
      if (actionName === "reins_trigger_review" && chatId) {
        const srcThread = String(val.source_session_id ?? "");
        const srcHarness = String(val.source_harness ?? "");
        const rootId = String(val.root_id ?? "");
        const revHarness = String(val.reviewer_harness ?? "");
        void triggerReviewForThread(
          conn,
          api,
          chatId,
          srcThread,
          srcHarness,
          rootId,
          revHarness
        ).catch(() => void 0);
        return buildCallbackResult("info", "\u5DF2\u53D1\u8D77\u4EE3\u7801\u5BA1\u9605\u2026");
      }
      if (actionName === "reins_apply_review_fix" && chatId) {
        const reviewRunId = String(val.review_run_id ?? "");
        const rec = reviewRecords.get(reviewRunId);
        if (!rec) {
          return buildCallbackResult("warning", "\u5BA1\u9605\u8BB0\u5F55\u5DF2\u8FC7\u671F");
        }
        void (async () => {
          const fixPrompt = buildReviewFixPrompt(rec.reviewOutput, rec.reviewerProvider);
          const cardId = await api.replyCard(
            chatId,
            void 0,
            buildCardV2({
              title: `Fixing \xB7 ${rec.writerProvider}`,
              subtitle: `Thread ${rec.writerThreadId.slice(0, 12)}`,
              bodyMd: "\u2699\uFE0F \u6B63\u5728\u5C06\u5BA1\u9605\u610F\u89C1\u56DE\u4F20\u7ED9\u7F16\u5199\u6A21\u578B\u8FDB\u884C\u4FEE\u590D\u2026",
              color: "blue"
            })
          );
          const launched = await bridge.startOrContinueThread({
            projectId: rec.projectId,
            threadId: rec.writerThreadId,
            prompt: fixPrompt,
            requestedHarness: rec.writerProvider
          });
          watchThreadRun({
            conn,
            api,
            chatId,
            cardMessageId: cardId,
            threadId: launched.threadId,
            runId: launched.runId,
            projectId: launched.projectId,
            workspaceRoot: launched.workspaceRoot,
            provider: launched.providerInstanceId,
            prompt: fixPrompt,
            reviewMeta: {
              writerProvider: rec.writerProvider,
              writerThreadId: rec.writerThreadId,
              isReviewStage: false,
              isFixStage: true
            }
          });
        })();
        return buildCallbackResult(
          "success",
          "\u5DF2\u6D3E\u53D1\u4FEE\u590D\u4EFB\u52A1",
          buildCardV2({
            title: `Fix Dispatched \xB7 ${rec.writerProvider}`,
            bodyMd: "\u5DF2\u5C06 Review Findings \u53D1\u9001\u81F3\u539F\u7F16\u5199\u4F1A\u8BDD\u3002",
            color: "green"
          })
        );
      }
      if (actionName === "reins_dismiss_review") {
        const reviewRunId = String(val.review_run_id ?? "");
        const rec = reviewRecords.get(reviewRunId);
        if (rec) {
          reviewRecords.set(reviewRunId, { ...rec, dismissed: true });
        }
        return buildCallbackResult(
          "info",
          "\u5DF2\u5FFD\u7565",
          buildCardV2({
            title: "Review Dismissed",
            bodyMd: "\u5DF2\u6807\u8BB0\u4E3A\u901A\u8FC7/\u5FFD\u7565\u3002",
            color: "neutral"
          })
        );
      }
      if (actionName === "reins_export_feishu_doc" && chatId) {
        const sid = String(val.session_id ?? "");
        const rootId = String(val.root_id ?? "");
        void (async () => {
          const proj = await bridge.getThreadProjection(sid);
          const project = await bridge.resolveProject(rootId || proj.thread.projectId);
          const content = proj.messages.filter((m) => m.role === "assistant" && m.text.trim()).slice(-2).map((m) => m.text).join("\n\n---\n\n");
          const userOpenId = await store.getFeishuState("last_user_open_id", "owner");
          const delivered = await publishArtifactsToFeishu({
            api,
            chatIds: await resolveDeliveryChatIds(chatId, project.projectId),
            userOpenId: userOpenId ?? void 0,
            prompt: "\u5BFC\u51FA\u98DE\u4E66\u6587\u6863",
            outputText: content || "(empty)",
            workspaceRoot: project.workspaceRoot,
            explicitTitle: proj.thread.title,
            forcePublish: true
          });
          const buttons = delivered.filter(
            (d) => typeof d.url === "string" && d.url.length > 0
          ).map((d) => ({
            label: `${d.kind === "sheet" ? "\u{1F4CA}" : "\u{1F4C4}"} ${d.title.slice(0, 18)}`,
            type: "primary",
            url: d.url
          }));
          await api.replyCard(
            chatId,
            void 0,
            buildCardV2({
              title: "\u98DE\u4E66\u6587\u6863\u5BFC\u51FA\u5B8C\u6210",
              bodyMd: delivered.map((d) => `- **${d.title}**${d.url ? `: ${d.url}` : ""}`).join("\n") || "\u65E0\u8F93\u51FA",
              color: buttons.length > 0 ? "green" : "orange",
              buttons
            })
          );
        })();
        return buildCallbackResult("info", "\u6B63\u5728\u751F\u6210\u98DE\u4E66\u4E91\u6587\u6863\u2026");
      }
      if (actionName === "reins_sync_session" && chatId) {
        const sid = String(val.session_id ?? "");
        if (sid) {
          const proj = await bridge.getThreadProjection(sid);
          const latestMsg = [...proj.messages].reverse().find((m) => m.role === "assistant")?.text ?? "(\u65E0\u8F93\u51FA)";
          return buildCallbackResult(
            "info",
            "\u5DF2\u540C\u6B65\u6700\u65B0\u72B6\u6001",
            buildCardV2({
              title: `Sync \xB7 ${proj.thread.title}`,
              bodyMd: chunkMarkdownSafe(latestMsg, 3200)[0] ?? latestMsg,
              color: "blue"
            })
          );
        }
        return buildCallbackResult("info", "\u65E0\u53EF\u540C\u6B65\u4F1A\u8BDD");
      }
      if (actionName === "reins_resume_session" && chatId) {
        const sid = String(val.session_id ?? "");
        const rootId = String(val.root_id ?? "");
        const harness = String(val.harness ?? "");
        void (async () => {
          const cardId = await api.replyCard(
            chatId,
            void 0,
            buildCardV2({
              title: `Resuming \xB7 ${harness || "agent"}`,
              bodyMd: "\u2699\uFE0F \u6B63\u5728\u7EE7\u7EED\u4F1A\u8BDD\u2026",
              color: "blue"
            })
          );
          const launched = await bridge.startOrContinueThread({
            projectId: rootId || null,
            threadId: sid,
            prompt: "Please continue and summarize the current status.",
            requestedHarness: harness || null
          });
          watchThreadRun({
            conn,
            api,
            chatId,
            cardMessageId: cardId,
            threadId: launched.threadId,
            runId: launched.runId,
            projectId: launched.projectId,
            workspaceRoot: launched.workspaceRoot,
            provider: launched.providerInstanceId,
            prompt: "continue"
          });
        })();
        return buildCallbackResult("info", "\u6B63\u5728\u6062\u590D\u4F1A\u8BDD\u2026");
      }
      if (actionName === "reins_stop_session") {
        const sid = String(val.session_id ?? "");
        if (sid) {
          await bridge.forceStopThread(sid).catch(
            () => bridge.interruptThread(sid).catch(() => void 0)
          );
        }
        return buildCallbackResult(
          "warning",
          "\u5DF2\u8BF7\u6C42\u505C\u6B62",
          buildCardV2({ title: "Stopped", bodyMd: "\u5DF2\u4E2D\u65AD\u8BE5\u7EBF\u7A0B\u7684\u5F53\u524D\u8FD0\u884C\u3002", color: "neutral" })
        );
      }
      return buildCallbackResult("info", "\u64CD\u4F5C\u5DF2\u6536\u5230");
    };
    const catchUpChatMessages = async (conn, api) => {
      const chatIds = await listSyncChatIds();
      const nowSec = Math.floor(Date.now() / 1e3);
      for (const chatId of chatIds) {
        const storedWm = await store.getFeishuState("chat_watermark", chatId);
        const startSec = Math.max(nowSec - 900, storedWm ?? nowSec - 180);
        const items = await api.listChatMessages(chatId, startSec).catch(() => []);
        let maxCreateSec = startSec;
        for (const item of items) {
          if (item.deleted || item.sender?.sender_type !== "user" || !item.message_id) continue;
          const createMs = Number(item.create_time ?? "0");
          const createSec = createMs > 1e12 ? Math.floor(createMs / 1e3) : createMs;
          if (createSec > maxCreateSec) maxCreateSec = createSec;
          const isNew = await markSeen(`${conn.id}:${item.message_id}`);
          if (!isNew) continue;
          await handleParsedMessage(conn, api, {
            messageId: item.message_id,
            rootId: item.root_id,
            parentId: item.parent_id,
            threadKey: item.thread_id,
            chatId,
            chatType: chatId.startsWith("oc_") ? "group" : "p2p",
            senderOpenId: item.sender?.id,
            msgType: item.msg_type ?? "text",
            rawContent: item.body?.content ?? "{}"
          }).catch(() => void 0);
        }
        if (maxCreateSec > startSec) {
          await store.setFeishuState("chat_watermark", chatId, maxCreateSec);
        }
      }
    };
    const stopConnection = async (connectionId) => {
      const active = runtimes.get(connectionId);
      if (!active) return;
      clearInterval(active.catchUpTimer);
      active.wsClient?.stop();
      runtimes.delete(connectionId);
    };
    const syncConnection = async (conn) => {
      await stopConnection(conn.id);
      if (!conn.enabled || conn.kind !== "feishu") {
        return;
      }
      const appId = typeof conn.config.app_id === "string" ? conn.config.app_id.trim() : "";
      const appSecret = typeof conn.config.app_secret === "string" ? conn.config.app_secret.trim() : "";
      const channelMode = typeof conn.config.channel_mode === "string" ? conn.config.channel_mode : "websocket";
      if (!appId || !appSecret) {
        return;
      }
      const api = new FeishuApiClient(appId, appSecret);
      const runtime = {
        conn,
        api,
        wsClient: null,
        catchUpTimer: setInterval(() => {
          void catchUpChatMessages(conn, api).catch(() => void 0);
        }, CATCHUP_INTERVAL_MS),
        status: channelMode === "webhook" ? "webhook-ready" : "starting"
      };
      if (channelMode !== "webhook") {
        const wsClient = new FeishuWSClient({
          appId,
          appSecret,
          onStatus: (st) => {
            runtime.status = st;
            console.log(`[feishu:${conn.id}] WS status -> ${st}`);
          },
          onConnect: () => {
            console.log(`[feishu:${conn.id}] WS connected (appId=${appId})`);
            void catchUpChatMessages(conn, api).catch(() => void 0);
          },
          onEvent: async (msgType, payloadBytes) => {
            const text = new TextDecoder().decode(payloadBytes);
            let payload = {};
            try {
              payload = JSON.parse(text);
            } catch {
              return { code: 200 };
            }
            if (msgType === "card") {
              console.log(`[feishu:${conn.id}] WS card action`);
              const eventObj2 = payload.event ?? payload;
              const resBytes = await handleCardAction(conn, api, eventObj2);
              return { code: 200, data: resBytes };
            }
            const header = payload.header ?? {};
            const eventType = String(header.event_type ?? "");
            const eventObj = payload.event ?? {};
            console.log(`[feishu:${conn.id}] WS event: ${eventType || msgType}`);
            if (eventType === "card.action.trigger") {
              const resBytes = await handleCardAction(conn, api, eventObj);
              return { code: 200, data: resBytes };
            }
            if (eventType === "im.message.receive_v1") {
              const message = eventObj.message ?? {};
              const sender = eventObj.sender ?? {};
              const senderIdObj = sender.sender_id ?? {};
              const msgId = String(message.message_id ?? "");
              const chatId = String(message.chat_id ?? "");
              const chatType = String(message.chat_type ?? "p2p");
              const messageType = String(message.message_type ?? "text");
              console.log(
                `[feishu:${conn.id}] msg id=${msgId} chat=${chatId} type=${chatType}/${messageType}`
              );
              if (!msgId || !chatId) return { code: 200 };
              const isNew = await markSeen(`${conn.id}:${msgId}`);
              if (!isNew) return { code: 200 };
              try {
                store.enqueueTrigger({
                  id: makeId("trg"),
                  connectionId: conn.id,
                  kind: conn.kind,
                  dedupKey: `ws:${msgId}`,
                  state: "accepted",
                  reason: null,
                  threadId: null,
                  runId: null,
                  sourceRef: `feishu:${chatId}:${msgId}`,
                  instruction: null,
                  materials: null,
                  runsPerHour: conn.runsPerHour
                });
              } catch {
              }
              const mentions = Array.isArray(message.mentions) ? message.mentions : [];
              const senderOpenId = typeof senderIdObj.open_id === "string" ? senderIdObj.open_id : void 0;
              void handleParsedMessage(conn, api, {
                messageId: msgId,
                rootId: typeof message.root_id === "string" ? message.root_id : void 0,
                parentId: typeof message.parent_id === "string" ? message.parent_id : void 0,
                threadKey: typeof message.thread_id === "string" ? message.thread_id : void 0,
                chatId,
                chatType,
                senderOpenId,
                msgType: messageType,
                rawContent: String(message.content ?? "{}"),
                hasMentions: mentions.length > 0
              }).catch((err) => {
                const errMsg = err instanceof Error ? err.message : String(err);
                console.error(`[feishu:${conn.id}] handleParsedMessage failed:`, errMsg);
                void api.replyCard(
                  chatId,
                  msgId,
                  buildCardV2({
                    title: "Error",
                    bodyMd: errMsg,
                    color: "red"
                  })
                ).catch((replyErr) => {
                  console.error(
                    `[feishu:${conn.id}] replyCard error:`,
                    replyErr instanceof Error ? replyErr.message : String(replyErr)
                  );
                });
              });
            }
            return { code: 200 };
          }
        });
        runtime.wsClient = wsClient;
        runtimes.set(conn.id, runtime);
        wsClient.start();
      } else {
        runtimes.set(conn.id, runtime);
      }
    };
    const handleWebhook = async (input) => {
      const { conn, rawBody } = input;
      const body = safeParseJsonObject(rawBody);
      if (!body) {
        return { status: 400, body: { error: "invalid json" } };
      }
      const expectedToken = typeof conn.config.verification_token === "string" ? conn.config.verification_token.trim() : "";
      if (expectedToken) {
        const header2 = body.header ?? {};
        const actualToken = String(body.token ?? header2.token ?? "").trim();
        if (!actualToken || !constantTimeEqualStrings(actualToken, expectedToken)) {
          return { status: 401, body: { error: "invalid verification token" } };
        }
      }
      if (body.type === "url_verification") {
        return { status: 200, body: { challenge: body.challenge ?? "" } };
      }
      if (!conn.enabled) {
        return { status: 200, body: { ok: true, ignored: "disabled" } };
      }
      const appId = typeof conn.config.app_id === "string" ? conn.config.app_id.trim() : "";
      const appSecret = typeof conn.config.app_secret === "string" ? conn.config.app_secret.trim() : "";
      if (!appId || !appSecret) {
        return { status: 400, body: { error: "missing app_id or app_secret" } };
      }
      const api = runtimes.get(conn.id)?.api ?? new FeishuApiClient(appId, appSecret);
      const header = body.header ?? {};
      const eventType = String(header.event_type ?? "");
      const eventObj = body.event ?? {};
      if (eventType === "card.action.trigger") {
        const resBytes = await handleCardAction(conn, api, eventObj);
        const parsedCardResp = safeParseJsonObject(new TextDecoder().decode(resBytes));
        return { status: 200, body: parsedCardResp ?? { ok: true } };
      }
      const dedup = typeof header.event_id === "string" && header.event_id || sha256Hex2(rawBody).slice(0, 16);
      const enqueued = store.enqueueTrigger({
        id: makeId("trg"),
        connectionId: conn.id,
        kind: conn.kind,
        dedupKey: dedup,
        state: "accepted",
        reason: null,
        threadId: null,
        runId: null,
        sourceRef: `feishu:${dedup}`,
        instruction: null,
        materials: null,
        runsPerHour: conn.runsPerHour
      });
      if (enqueued.rateLimited) {
        return { status: 429, body: { error: "hourly rate limit exceeded" } };
      }
      if (!enqueued.added) {
        return { status: 200, body: { ok: true, deduplicated: true } };
      }
      if (eventType === "im.message.receive_v1") {
        const message = eventObj.message ?? {};
        const sender = eventObj.sender ?? {};
        const senderIdObj = sender.sender_id ?? {};
        const msgId = String(message.message_id ?? "");
        const chatId = String(message.chat_id ?? "");
        if (msgId && chatId) {
          const mentions = Array.isArray(message.mentions) ? message.mentions : [];
          void handleParsedMessage(conn, api, {
            messageId: msgId,
            rootId: typeof message.root_id === "string" ? message.root_id : void 0,
            parentId: typeof message.parent_id === "string" ? message.parent_id : void 0,
            threadKey: typeof message.thread_id === "string" ? message.thread_id : void 0,
            chatId,
            chatType: String(message.chat_type ?? "p2p"),
            senderOpenId: typeof senderIdObj.open_id === "string" ? senderIdObj.open_id : void 0,
            msgType: String(message.message_type ?? "text"),
            rawContent: String(message.content ?? "{}"),
            hasMentions: mentions.length > 0
          }).catch(() => void 0);
        }
      }
      return { status: 200, body: { ok: true, trigger_id: enqueued.trigger.id } };
    };
    const stopAll = () => {
      for (const [, rt] of runtimes) {
        clearInterval(rt.catchUpTimer);
        rt.wsClient?.stop();
      }
      runtimes.clear();
    };
    const getRuntimeStatus = (connectionId) => runtimes.get(connectionId)?.status;
    this.syncConnection = syncConnection;
    this.stopConnection = stopConnection;
    this.stopAll = stopAll;
    this.getRuntimeStatus = getRuntimeStatus;
    this.handleWebhook = handleWebhook;
  }
};

// src/entries/webhook.ts
import * as NodeCrypto4 from "node:crypto";
function makeId2(prefix) {
  return `${prefix}_${NodeCrypto4.randomBytes(8).toString("hex")}`;
}
function safeParsePayloadObject(rawBody) {
  try {
    const json = JSON.parse(rawBody || "{}");
    if (json && typeof json === "object" && !Array.isArray(json)) {
      return json;
    }
    return {};
  } catch {
    return { raw: rawBody };
  }
}
function interpolateTemplate(template, payload) {
  return template.replace(/\{\{\s*([a-zA-Z0-9_.-]+)\s*\}\}/g, (_match, key) => {
    const val = payload[key];
    if (val === void 0 || val === null) return "";
    return typeof val === "string" ? val : JSON.stringify(val);
  });
}
async function postCallback(callbackUrl, payload, idempotencyKey) {
  try {
    const resp = await fetch(callbackUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8e3)
    });
    if (!resp.ok) {
      return { ok: false, error: `HTTP ${resp.status}` };
    }
    return { ok: true, receipt: `http:${resp.status}` };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}
var WebhookAdapter = class {
  store;
  bridge;
  constructor(store, bridge) {
    this.store = store;
    this.bridge = bridge;
  }
  async handleInbound(input) {
    const { conn, rawBody, authorizationHeader } = input;
    const bearer = authorizationHeader?.replace(/^Bearer\s+/i, "").trim() ?? "";
    if (!bearer || !constantTimeMatchSecretHash(bearer, conn.secretHash)) {
      return { status: 401, body: { error: "unauthorized" } };
    }
    if (!conn.enabled) {
      return { status: 403, body: { error: "entry connection is disabled" } };
    }
    const parsed = safeParsePayloadObject(rawBody);
    const dedupRaw = typeof parsed.dedup_key === "string" && parsed.dedup_key.trim() || typeof parsed.id === "string" && parsed.id.trim() || sha256Hex2(rawBody).slice(0, 16);
    const template = typeof conn.config.instruction_template === "string" && conn.config.instruction_template.trim() ? conn.config.instruction_template : "Analyze the incoming webhook payload and summarize root cause & suggested next steps.";
    const renderedInstruction = interpolateTemplate(template, parsed);
    const materials = `<EXTERNAL_MATERIALS>
${rawBody}
</EXTERNAL_MATERIALS>`;
    const fullPrompt = `${renderedInstruction}

${materials}`;
    const enqueued = this.store.enqueueTrigger({
      id: makeId2("trg"),
      connectionId: conn.id,
      kind: conn.kind,
      dedupKey: dedupRaw,
      state: "accepted",
      reason: null,
      threadId: null,
      runId: null,
      sourceRef: `webhook:${dedupRaw}`,
      instruction: renderedInstruction,
      materials,
      runsPerHour: conn.runsPerHour
    });
    if (enqueued.rateLimited) {
      return {
        status: 429,
        body: { error: "hourly rate limit exceeded", trigger_id: enqueued.trigger.id }
      };
    }
    if (!enqueued.added) {
      return {
        status: 200,
        body: {
          ok: true,
          deduplicated: true,
          trigger_id: enqueued.trigger.id,
          thread_id: enqueued.trigger.threadId
        }
      };
    }
    const autonomy = typeof conn.config.autonomy === "string" ? conn.config.autonomy : "analyze";
    const runtimeMode = autonomy === "auto" ? "full-access" : "approval-required";
    const interactionMode = autonomy === "analyze" ? "plan" : "default";
    const now = Date.now();
    const callbackUrl = typeof conn.config.callback_url === "string" ? conn.config.callback_url.trim() : "";
    try {
      const launched = await this.bridge.startOrContinueThread({
        projectId: conn.projectId,
        title: `Webhook \xB7 ${conn.name} (${dedupRaw.slice(0, 10)})`,
        prompt: fullPrompt,
        requestedHarness: conn.providerInstanceId,
        requestedModel: conn.model,
        runtimeMode,
        interactionMode
      });
      this.store.updateTriggerState({
        id: enqueued.trigger.id,
        state: "running",
        threadId: launched.threadId,
        runId: launched.runId
      });
      if (callbackUrl) {
        const cbPayload = {
          phase: "accepted",
          connection_id: conn.id,
          trigger_id: enqueued.trigger.id,
          thread_id: launched.threadId,
          run_id: launched.runId
        };
        const cbRes = await postCallback(callbackUrl, cbPayload, `${enqueued.trigger.id}:accepted`);
        this.store.recordDelivery({
          id: makeId2("dlv"),
          connectionId: conn.id,
          triggerId: enqueued.trigger.id,
          phase: "accepted",
          state: cbRes.ok ? "sent" : "failed",
          attempts: 1,
          receipt: cbRes.receipt ?? null,
          lastError: cbRes.error ?? null,
          payloadJson: JSON.stringify(cbPayload),
          createdAt: now,
          updatedAt: now
        });
      } else {
        this.store.recordDelivery({
          id: makeId2("dlv"),
          connectionId: conn.id,
          triggerId: enqueued.trigger.id,
          phase: "accepted",
          state: "sent",
          attempts: 1,
          receipt: `thread:${launched.threadId}`,
          lastError: null,
          payloadJson: JSON.stringify({
            thread_id: launched.threadId,
            run_id: launched.runId
          }),
          createdAt: now,
          updatedAt: now
        });
      }
      return {
        status: 202,
        body: {
          ok: true,
          trigger_id: enqueued.trigger.id,
          thread_id: launched.threadId,
          run_id: launched.runId
        }
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      this.store.updateTriggerState({
        id: enqueued.trigger.id,
        state: "failed",
        reason: msg
      });
      const failedDelivery = {
        id: makeId2("dlv"),
        connectionId: conn.id,
        triggerId: enqueued.trigger.id,
        phase: "failed",
        state: "failed",
        attempts: 1,
        receipt: null,
        lastError: msg,
        payloadJson: JSON.stringify({ error: msg }),
        createdAt: now,
        updatedAt: now
      };
      this.store.recordDelivery(failedDelivery);
      return {
        status: 500,
        body: { error: msg, trigger_id: enqueued.trigger.id }
      };
    }
  }
};

// src/entries/service.ts
function randomHexId(prefix) {
  return `${prefix}_${NodeCrypto5.randomBytes(8).toString("hex")}`;
}
function generateEntrySecret() {
  return `t3_ek_${NodeCrypto5.randomBytes(16).toString("hex")}`;
}
function extractRunsPerHour(config, explicit, fallback = 20) {
  const raw = explicit ?? config.runs_per_hour;
  const parsed = typeof raw === "number" ? raw : Number(raw);
  return Number.isFinite(parsed) && parsed > 0 ? Math.min(240, Math.floor(parsed)) : fallback;
}
var EntryNotFoundError = class extends Error {
  code = "not_found";
  constructor(message) {
    super(message);
  }
};
var EntryValidationError = class extends Error {
  code;
  constructor(message, code = "validation_error") {
    super(message);
    this.code = code;
  }
};
var EntryService = class {
  store;
  feishu;
  webhook;
  constructor(store, bridge) {
    this.store = store;
    this.feishu = new FeishuAdapter(store, bridge);
    this.webhook = new WebhookAdapter(store, bridge);
  }
  withRuntimeStatus(conn) {
    const redacted = redactEntryConnection(conn);
    const runtimeStatus = conn.kind === "feishu" ? this.feishu.getRuntimeStatus(conn.id) : void 0;
    return runtimeStatus ? { ...redacted, runtimeStatus } : redacted;
  }
  listSchemas(lang = "zh") {
    return listLocalizedSchemas(lang);
  }
  list() {
    return this.store.listConnections().map((c) => this.withRuntimeStatus(c));
  }
  create(input) {
    if (!getEntrySchema(input.kind)) {
      throw new EntryValidationError(`\u4E0D\u652F\u6301\u7684\u63A5\u5165\u70B9\u7C7B\u578B "${input.kind}"\u3002`, "invalid_entry_kind");
    }
    const name = input.name?.trim();
    if (!name) {
      throw new EntryValidationError("\u63A5\u5165\u70B9\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A\u3002", "invalid_name");
    }
    const id = randomHexId("ent");
    const rawSecret = generateEntrySecret();
    const secretHash = sha256Hex2(rawSecret);
    const config = applySchemaDefaults(input.kind, input.config);
    const now = Date.now();
    const runsPerHour = extractRunsPerHour(
      config,
      input.runsPerHour,
      input.kind === "webhook" ? 10 : 20
    );
    const webhookUrl = input.kind === "feishu" ? `/api/hooks/feishu/${id}` : `/api/hooks/entry/${id}`;
    const conn = {
      id,
      kind: input.kind,
      name,
      enabled: false,
      projectId: input.projectId ?? null,
      providerInstanceId: input.providerInstanceId ?? null,
      model: input.model ?? null,
      config,
      hasSecret: true,
      secretHash,
      webhookUrl,
      runsPerHour,
      createdAt: now,
      updatedAt: now
    };
    this.store.insertConnection(conn);
    return {
      entry: this.withRuntimeStatus(conn),
      secret: input.kind === "feishu" ? null : rawSecret
    };
  }
  async update(input) {
    const existing = this.store.getConnection(input.id);
    if (!existing) {
      throw new EntryNotFoundError(`\u672A\u627E\u5230\u63A5\u5165\u70B9 "${input.id}"\u3002`);
    }
    const mergedConfig = input.config ? mergeConfigPreservingSecrets(existing.kind, existing.config, input.config) : existing.config;
    const runsPerHour = extractRunsPerHour(
      mergedConfig,
      input.runsPerHour ?? existing.runsPerHour,
      existing.runsPerHour
    );
    const updated = {
      ...existing,
      name: input.name?.trim() || existing.name,
      enabled: input.enabled ?? existing.enabled,
      projectId: input.projectId !== void 0 ? input.projectId : existing.projectId,
      providerInstanceId: input.providerInstanceId !== void 0 ? input.providerInstanceId : existing.providerInstanceId,
      model: input.model !== void 0 ? input.model : existing.model,
      config: mergedConfig,
      runsPerHour,
      updatedAt: Date.now()
    };
    this.store.updateConnection(updated);
    if (updated.kind === "feishu") {
      await this.feishu.syncConnection(updated);
    }
    return this.withRuntimeStatus(updated);
  }
  async remove(id) {
    await this.feishu.stopConnection(id);
    const deleted = this.store.deleteConnection(id);
    if (!deleted) {
      throw new EntryNotFoundError(`\u672A\u627E\u5230\u63A5\u5165\u70B9 "${id}"\u3002`);
    }
    return true;
  }
  rotateSecret(id) {
    const existing = this.store.getConnection(id);
    if (!existing) {
      throw new EntryNotFoundError(`\u672A\u627E\u5230\u63A5\u5165\u70B9 "${id}"\u3002`);
    }
    const nextSecret = generateEntrySecret();
    this.store.updateConnection({
      ...existing,
      hasSecret: true,
      secretHash: sha256Hex2(nextSecret),
      updatedAt: Date.now()
    });
    return nextSecret;
  }
  inspect(id) {
    const existing = this.store.getConnection(id);
    if (!existing) {
      throw new EntryNotFoundError(`\u672A\u627E\u5230\u63A5\u5165\u70B9 "${id}"\u3002`);
    }
    return {
      triggers: this.store.listTriggers(id, 30),
      deliveries: this.store.listDeliveries(id, 30)
    };
  }
  simulate(id, text) {
    const existing = this.store.getConnection(id);
    if (!existing) {
      throw new EntryNotFoundError(`\u672A\u627E\u5230\u63A5\u5165\u70B9 "${id}"\u3002`);
    }
    const sample = text?.trim() || "/reins help";
    const defaultHarness = existing.providerInstanceId || "codex";
    const plan = parseMessage(sample, null, defaultHarness, true);
    const card = buildCardV2({
      title: `Simulation \xB7 ${existing.name}`,
      subtitle: `${existing.kind} -> ${plan.harness}${existing.projectId ? ` (${existing.projectId})` : ""}`,
      bodyMd: sample,
      footer: "Dry-run Card 2.0 Preview",
      color: "blue"
    });
    return {
      plan,
      card
    };
  }
  replayDelivery(id, deliveryId) {
    const delivery = this.store.getDelivery(id, deliveryId);
    if (!delivery) {
      throw new EntryNotFoundError(`\u672A\u627E\u5230\u6295\u9012\u8BB0\u5F55 "${deliveryId}"\u3002`);
    }
    const updated = {
      ...delivery,
      state: "sent",
      attempts: delivery.attempts + 1,
      lastError: null,
      updatedAt: Date.now()
    };
    this.store.recordDelivery(updated);
    return updated;
  }
  async handleFeishuWebhook(entryId, rawBody) {
    const conn = this.store.getConnection(entryId);
    if (!conn || conn.kind !== "feishu") {
      return { status: 404, body: { error: "feishu entry not found" } };
    }
    return await this.feishu.handleWebhook({ conn, rawBody });
  }
  async handleGenericWebhook(entryId, rawBody, authorizationHeader) {
    const conn = this.store.getConnection(entryId);
    if (!conn || conn.kind === "feishu") {
      return { status: 404, body: { error: "entry not found" } };
    }
    return await this.webhook.handleInbound({ conn, rawBody, authorizationHeader });
  }
  async start() {
    const connections = this.store.listConnections();
    for (const conn of connections) {
      if (conn.enabled && conn.kind === "feishu") {
        try {
          await this.feishu.syncConnection(conn);
        } catch {
        }
      }
    }
  }
  stop() {
    this.feishu.stopAll();
  }
};

// src/guides/setupGuides.ts
import os from "node:os";
var FEISHU_REQUIRED_SCOPES = [
  "im:message",
  "im:message.p2p_msg:readonly",
  "im:message.group_at_msg:readonly",
  "im:message:send_as_bot",
  "im:message:update",
  "im:resource",
  "im:chat",
  "im:chat:readonly",
  "docx:document",
  "sheets:spreadsheet",
  "drive:drive",
  "contact:user.base:readonly"
];
var FEISHU_PERMISSIONS_IMPORT_OBJECT = {
  scopes: {
    tenant: [...FEISHU_REQUIRED_SCOPES],
    user: []
  }
};
var FEISHU_PERMISSIONS_JSON = JSON.stringify(FEISHU_PERMISSIONS_IMPORT_OBJECT, null, 2);
function deriveDeviceSlug(rawHostname) {
  const base = (rawHostname ?? os.hostname()).trim().replace(/\.(?:local|lan|home|internal)$/i, "").replace(
    /^[a-z0-9-]+?(?:de|'?s-|-s-?)(macbook(?:-[a-z0-9]+)*|imac(?:-[a-z0-9]+)*|mac-(?:mini|studio|pro)(?:-[a-z0-9]+)*)$/i,
    "$1"
  );
  const normalized = base.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32).replace(/-+$/g, "");
  return normalized || "host";
}
function buildSuggestedHostname(deviceSlug, baseDomain = "your-domain.com") {
  return `t3-${deriveDeviceSlug(deviceSlug)}.${baseDomain}`;
}
function buildSuggestedTunnelName(deviceSlug) {
  return `t3-reins-${deriveDeviceSlug(deviceSlug)}`;
}
function buildCloudflareAiPrompt(options) {
  const port = options?.proxyPort && options.proxyPort > 0 ? options.proxyPort : 18789;
  const slug = deriveDeviceSlug(options?.deviceSlug?.trim() || void 0);
  const tunnelName = buildSuggestedTunnelName(slug);
  const host = options?.hostname?.trim() || `t3-${slug}.example.com`;
  const targetUrl = `http://127.0.0.1:${port}`;
  const isEn = options?.lang === "en";
  if (options?.mode === "quick") {
    if (isEn) {
      return [
        `Please check cloudflared on this machine and launch a temporary Cloudflare Quick Tunnel for local T3 Reins at ${targetUrl}:`,
        `1. Verify \`cloudflared\` is installed (install via \`brew install cloudflared\` on macOS if missing).`,
        `2. Run Quick Tunnel using IPv4 loopback:`,
        `   cloudflared tunnel --no-autoupdate --url ${targetUrl}`,
        `3. Wait for the generated \`https://*.trycloudflare.com\` URL.`,
        `4. Verify \`/reins/login\` responds over HTTPS and remind me to enable an Access Key at ${targetUrl}/reins.`
      ].join("\n");
    }
    return [
      `\u8BF7\u5E2E\u6211\u5728\u5F53\u524D\u7535\u8111\u68C0\u67E5\u5E76\u542F\u52A8\u4E00\u6B21 Cloudflare Quick Tunnel\uFF08\u4E34\u65F6\u516C\u7F51 HTTPS \u57DF\u540D\uFF09\u6765\u66B4\u9732\u672C\u5730\u7684 T3 Reins \u670D\u52A1 ${targetUrl}\uFF1A`,
      `1. \u68C0\u67E5\u672C\u673A\u662F\u5426\u5DF2\u5B89\u88C5 \`cloudflared\`\uFF08\u5982\u672A\u5B89\u88C5\uFF1AmacOS \u7528 \`brew install cloudflared\`\uFF0CLinux \u7528\u5B98\u65B9\u4E8C\u8FDB\u5236\uFF09\u3002`,
      `2. \u6267\u884C\u547D\u4EE4\u542F\u52A8 Quick Tunnel\uFF08\u52A1\u5FC5\u4F7F\u7528 IPv4 loopback\uFF09\uFF1A`,
      `   cloudflared tunnel --no-autoupdate --url ${targetUrl}`,
      `3. \u7B49\u5F85\u8F93\u51FA\u4E2D\u7684 \`https://*.trycloudflare.com\` \u516C\u7F51\u5730\u5740\u3002`,
      `4. \u9A8C\u8BC1\u516C\u7F51\u5730\u5740\u53EF\u6B63\u5E38\u8BBF\u95EE \`/reins/login\`\uFF0C\u5E76\u63D0\u9192\u6211\u5728 ${targetUrl}/reins \u5F00\u542F Access Key \u8BBF\u95EE\u5BC6\u94A5\u9501\u3002`
    ].join("\n");
  }
  if (isEn) {
    return [
      `Please configure a persistent Cloudflare Named Tunnel for local T3 Reins (${targetUrl}) and output the Tunnel Token or run command:`,
      ``,
      `Target parameters:`,
      `- Local loopback URL: ${targetUrl} (use 127.0.0.1 instead of localhost or [::1])`,
      `- Target hostname: ${host} (ask me first if not decided; prefer single-level t3-<device>.<domain> so multi-device tunnels do not collide and free Cloudflare *.<domain> Universal SSL works without paid ACM)`,
      ``,
      `Steps:`,
      `1. Check \`cloudflared --version\`; install the latest stable release if missing.`,
      `2. Run \`cloudflared tunnel login\` if ~/.cloudflared/cert.pem does not exist, and pause for browser domain authorization.`,
      `3. Create named tunnel: \`cloudflared tunnel create ${tunnelName}\` and configure DNS: \`cloudflared tunnel route dns ${tunnelName} ${host}\`.`,
      `4. Retrieve the token (\`cloudflared tunnel token ${tunnelName}\`) or write ~/.cloudflared/config.yml routing \`${host}\` -> \`${targetUrl}\` (use \`--protocol http2\` if UDP QUIC is blocked).`,
      `5. Verify \`https://${host}/reins/login\` returns HTTP 200 and remind me to enable the Access Key gate.`
    ].join("\n");
  }
  return [
    `\u8BF7\u5E2E\u6211\u4E3A\u672C\u5730\u8FD0\u884C\u7684 T3 Reins\uFF08\u76D1\u542C\u5730\u5740 ${targetUrl}\uFF09\u81EA\u4E3B\u914D\u7F6E\u4E00\u4E2A\u53EF\u957F\u671F\u7A33\u5B9A\u4F7F\u7528\u7684 Cloudflare Named Tunnel\uFF0C\u5E76\u6700\u7EC8\u8F93\u51FA\u53EF\u586B\u5165\u63A7\u5236\u9762\u677F\u7684 Tunnel Token \u6216\u8FD0\u884C\u547D\u4EE4\uFF1A`,
    ``,
    `\u76EE\u6807\u53C2\u6570\uFF1A`,
    `- \u672C\u5730\u56DE\u73AF\u670D\u52A1\u5730\u5740\uFF1A${targetUrl}\uFF08\u8BF7\u52A1\u5FC5\u4F7F\u7528 127.0.0.1 \u800C\u975E localhost \u6216 [::1]\uFF09`,
    `- \u671F\u671B\u7ED1\u5B9A\u57DF\u540D\uFF1A${host}\uFF08\u5982\u5C1A\u672A\u51B3\u5B9A\uFF0C\u8BF7\u5148\u8BE2\u95EE\u6211\uFF1B\u63A8\u8350\u7528\u5355\u5C42\u5B50\u57DF \`t3-<\u8BBE\u5907\u540D>.\u4F60\u7684\u57DF\u540D\`\uFF0C\u591A\u8BBE\u5907\u4E92\u4E0D\u51B2\u7A81\u4E14\u76F4\u63A5\u517C\u5BB9 Cloudflare \u514D\u8D39 \`*.\u4F60\u7684\u57DF\u540D\` SSL \u8BC1\u4E66\uFF0C\u65E0\u9700\u52A0\u8D2D ACM\uFF09`,
    ``,
    `\u8BF7\u6309\u4EE5\u4E0B\u6B65\u9AA4\u9010\u6B65\u68C0\u67E5\u5E76\u6267\u884C\uFF08\u9700\u8981\u6211\u5728\u6D4F\u89C8\u5668\u767B\u5F55\u6388\u6743\u65F6\u8BF7\u505C\u4E0B\u6765\u63D0\u793A\u6211\uFF09\uFF1A`,
    `1. \u68C0\u67E5 \`cloudflared --version\` \u662F\u5426\u53EF\u7528\uFF1B\u5982\u672A\u5B89\u88C5\uFF0C\u8BF7\u5B89\u88C5\u6700\u65B0\u7A33\u5B9A\u7248\uFF08macOS \u4F18\u5148 \`brew install cloudflared\`\uFF09\u3002`,
    `2. \u8FD0\u884C \`cloudflared tunnel login\`\uFF08\u5982 ~/.cloudflared/cert.pem \u5C1A\u4E0D\u5B58\u5728\uFF09\uFF0C\u8BA9\u6211\u5728\u6D4F\u89C8\u5668\u4E2D\u9009\u4E2D\u76EE\u6807 Cloudflare \u57DF\u540D\u5B8C\u6210\u6388\u6743\u3002`,
    `3. \u521B\u5EFA\u547D\u540D\u96A7\u9053\uFF1A\`cloudflared tunnel create ${tunnelName}\`\uFF0C\u5E76\u81EA\u52A8\u914D\u7F6E DNS CNAME\uFF1A\`cloudflared tunnel route dns ${tunnelName} ${host}\`\u3002`,
    `4. \u83B7\u53D6\u8BE5\u96A7\u9053\u7684\u8FD0\u884C Token\uFF08\`cloudflared tunnel token ${tunnelName}\`\uFF09\u6216\u751F\u6210 ~/.cloudflared/config.yml\uFF0C\u4F7F \`${host}\` \u7684\u5165\u7AD9\u6D41\u91CF\u8F6C\u53D1\u5230 \`${targetUrl}\`\uFF08\u5982\u9047 UDP QUIC \u53D7\u9650\u7F51\u7EDC\uFF0C\u542F\u7528 \`--protocol http2\`\uFF09\u3002`,
    `5. \u9A8C\u8BC1 HTTPS \u8BBF\u95EE \`https://${host}/reins/login\` \u662F\u5426\u8FD4\u56DE 200\uFF0C\u5E76\u8F93\u51FA\u8981\u7C98\u8D34\u8FDB\u300CT3 Reins \u63A7\u5236\u9762\u677F \u2192 \u8FDC\u7A0B\u96A7\u9053 & \u5BC6\u94A5\u300D\u7684\u6700\u7EC8\u53C2\u6570\uFF0C\u540C\u65F6\u63D0\u9192\u6211\u542F\u7528 Access Key \u9632\u62A4\u3002`
  ].join("\n");
}
function buildFeishuAiPrompt(options) {
  const port = options?.proxyPort && options.proxyPort > 0 ? options.proxyPort : 18789;
  const baseUrl = options?.publicUrl?.trim() || `http://127.0.0.1:${port}`;
  if (options?.lang === "en") {
    return [
      `Please help configure and verify a Feishu/Lark Bot entry point connected to local T3 Reins (${baseUrl}/reins):`,
      ``,
      `Checklist:`,
      `1. Confirm an enterprise self-built app exists in Feishu/Lark Open Platform (https://open.feishu.cn/app or https://open.larksuite.com/app) with Bot capability enabled and App ID (cli_...) + App Secret copied.`,
      `2. Batch import these scopes under Permissions:
${FEISHU_PERMISSIONS_JSON}`,
      `3. Under Events & Callbacks:`,
      `   - Event subscription mode: Receive events through persistent connection (WebSocket, no public IP needed);`,
      `   - Required event: \`im.message.receive_v1\`;`,
      `   - Card callback mode: Persistent connection with \`card.action.trigger\` (for interactive HITL approval cards).`,
      `   - Important order: Create & click Start in T3 Reins first so the bot connects online before clicking Save in the developer console!`,
      `4. Check \`http://127.0.0.1:${port}/api/reins/entries\` for \`ws_connected\` status and simulate \`/reins help\`.`
    ].join("\n");
  }
  return [
    `\u8BF7\u5E2E\u6211\u534F\u52A9\u914D\u7F6E\u5E76\u9A8C\u8BC1\u63A5\u5165\u672C\u5730 T3 Reins\uFF08\u63A7\u5236\u9762\u677F ${baseUrl}/reins\uFF09\u7684\u300C\u98DE\u4E66\u673A\u5668\u4EBA\u300D\u63A5\u5165\u70B9\uFF1A`,
    ``,
    `\u8BF7\u5B8C\u6210\u4EE5\u4E0B\u6838\u5BF9\u4E0E\u5F15\u5BFC\u5DE5\u4F5C\uFF1A`,
    `1. \u786E\u8BA4\u6211\u5DF2\u7ECF\u5728\u98DE\u4E66\u5F00\u653E\u5E73\u53F0\uFF08https://open.feishu.cn/app \uFF09\u521B\u5EFA\u300C\u4F01\u4E1A\u81EA\u5EFA\u5E94\u7528\u300D\uFF0C\u5E76\u5F00\u542F\u300C\u673A\u5668\u4EBA\u300D\u80FD\u529B\uFF0C\u62FF\u5230 App ID (cli_...) \u548C App Secret\u3002`,
    `2. \u5982\u679C\u6211\u8FD8\u6CA1\u6709\u5BFC\u5165\u6743\u9650\uFF0C\u8BF7\u8BA9\u6211\u590D\u5236\u6807\u51C6\u6743\u9650 JSON \u5230\u98DE\u4E66\u300C\u6743\u9650\u7BA1\u7406 \u2192 \u6279\u91CF\u5BFC\u5165/\u5BFC\u51FA\u6743\u9650\u300D\uFF1A
${FEISHU_PERMISSIONS_JSON}`,
    `3. \u68C0\u67E5\u300C\u4E8B\u4EF6\u4E0E\u56DE\u8C03\u300D\u914D\u7F6E\uFF1A`,
    `   - \u4E8B\u4EF6\u8BA2\u9605\u65B9\u5F0F\uFF1A\u63A8\u8350\u9009\u62E9\u300C\u4F7F\u7528\u957F\u8FDE\u63A5\u63A5\u6536\u4E8B\u4EF6\u300D\uFF08WebSocket \u6A21\u5F0F\uFF0C\u65E0\u9700\u516C\u7F51 IP\uFF09\uFF1B`,
    `   - \u5FC5\u9700\u4E8B\u4EF6\uFF1A\`im.message.receive_v1\`\uFF08\u63A5\u6536\u6D88\u606F\uFF09\uFF1B`,
    `   - \u5361\u7247\u56DE\u8C03\u8BA2\u9605\u65B9\u5F0F\uFF1A\u9009\u62E9\u300C\u4F7F\u7528\u957F\u8FDE\u63A5\u63A5\u6536\u56DE\u8C03\u300D\uFF0C\u6DFB\u52A0 \`card.action.trigger\`\uFF08\u7528\u4E8E\u4EA4\u4E92\u5F0F\u5BA1\u6279\u5361\u7247\u4E0E\u95EE\u7B54\u8868\u5355\uFF09\u3002`,
    `   - \u6CE8\u610F\u987A\u5E8F\uFF1A\u5FC5\u987B\u5148\u5728 T3 Reins \u4E2D\u521B\u5EFA\u5E76\u70B9\u51FB\u300C\u542F\u52A8\u300D\u98DE\u4E66\u8FDE\u63A5\uFF0C\u4F7F\u5176\u4E0E\u98DE\u4E66\u5EFA\u7ACB\u5728\u7EBF\u957F\u8FDE\u63A5\u540E\uFF0C\u518D\u5728\u98DE\u4E66\u540E\u53F0\u70B9\u51FB\u4E8B\u4EF6\u9875\u9762\u7684\u300C\u4FDD\u5B58\u300D\uFF01`,
    `4. \u8C03\u7528\u672C\u673A \`http://127.0.0.1:${port}/api/reins/entries\` \u6216\u5728 UI \u68C0\u67E5\u98DE\u4E66\u63A5\u5165\u70B9\u662F\u5426\u5904\u4E8E \`ws_connected\` \u5728\u7EBF\u72B6\u6001\uFF0C\u5E76\u4F7F\u7528 \`/reins help\` \u6A21\u62DF\u9A8C\u8BC1\u8DEF\u7531\u4E0E Card JSON 2.0 \u6E32\u67D3\u662F\u5426\u6B63\u786E\u3002`
  ].join("\n");
}
function buildSetupGuides(options) {
  const port = options?.proxyPort && options.proxyPort > 0 ? options.proxyPort : 18789;
  const slug = deriveDeviceSlug(options?.deviceSlug?.trim() || void 0);
  const host = options?.hostname?.trim() || `t3-${slug}.example.com`;
  const suggestedExampleHost = buildSuggestedHostname(slug);
  const isEn = options?.lang === "en";
  if (isEn) {
    return {
      cloudflare: {
        title: "Cloudflare Tunnel Remote Access Guide",
        subtitle: "Expose local T3 Code over HTTPS without touching its source or opening router ports.",
        modes: [
          {
            id: "quick",
            label: "Quick Tunnel (Zero Config)",
            badge: "No account needed",
            description: "Spin up a temporary *.trycloudflare.com HTTPS URL in seconds.",
            steps: [
              {
                title: "1. Enable Access Key",
                summary: "Protect remote access with a secret gate before opening a tunnel.",
                details: ["Generate a random key or set a custom password and enable the toggle."]
              },
              {
                title: "2. Start Quick Tunnel",
                summary: "Run cloudflared against local T3 Reins.",
                details: ["Pick Quick Tunnel, click Save, then click Start Tunnel."]
              }
            ]
          },
          {
            id: "named_dashboard",
            label: "Named Tunnel (Custom Domain)",
            badge: "Permanent Domain",
            description: "Bind your own Cloudflare domain to 127.0.0.1.",
            steps: [
              {
                title: "1. Create Tunnel in Zero Trust",
                summary: "Open Networks -> Tunnels and copy the Cloudflared token.",
                details: [
                  `Point Public Hostname HTTP to 127.0.0.1:${port} (recommended hostname: ${suggestedExampleHost}).`
                ]
              },
              {
                title: "2. Save Token in T3 Reins",
                summary: "Paste token and hostname, then start the tunnel.",
                details: ["Enable auto-start to keep it online across restarts."]
              }
            ]
          },
          {
            id: "named_cli",
            label: "AI Auto-Setup / CLI",
            badge: "1-Click Prompt",
            description: "Hand the prompt to an AI agent to configure cloudflared automatically.",
            steps: [
              {
                title: "Copy Prompt to Agent",
                summary: "Run cloudflared login, tunnel create, and DNS route automatically.",
                details: [`Verify https://${host}/reins/login returns HTTP 200.`]
              }
            ]
          },
          {
            id: "external",
            label: "External Proxy (BYO URL)",
            badge: "Zero process",
            description: "Point Tailscale Funnel, Nginx, Caddy, or FRP to localhost.",
            steps: [
              {
                title: "Forward to local T3 Reins",
                summary: `Forward WebSocket + HTTP traffic to http://127.0.0.1:${port}.`,
                details: ["Select External URL mode in T3 Reins and enter your public origin."]
              }
            ]
          }
        ],
        defaultAiPrompt: buildCloudflareAiPrompt({
          proxyPort: port,
          hostname: host,
          deviceSlug: slug,
          lang: "en"
        })
      },
      feishu: {
        title: "Feishu / Lark Entry Point Setup",
        subtitle: "Supports WebSocket persistent connection (no public IP needed) for streaming cards, HITL approvals, and docs export.",
        steps: [
          {
            title: "Step 1 \xB7 Create App & Enable Bot",
            summary: "Copy App ID and App Secret from Credentials & Basic Info.",
            details: ["Open Feishu/Lark Open Platform and add Bot capability."]
          },
          {
            title: "Step 2 \xB7 Batch Import Scopes",
            summary: "Paste the permissions JSON under Permissions -> Batch Import.",
            details: ["Includes IM messaging, chat, docs, and sheets scopes."]
          },
          {
            title: "Step 3 \xB7 Start Connection in T3 Reins",
            summary: "Create the feishu entry and click Start until status is ws_connected.",
            details: ["The persistent WebSocket client must be online before Step 4."]
          },
          {
            title: "Step 4 \xB7 Enable Persistent Connection Events",
            summary: "Select Persistent connection and subscribe to im.message.receive_v1 + card.action.trigger.",
            details: ["Save and publish a version in the developer console."]
          }
        ],
        permissionsJson: FEISHU_PERMISSIONS_JSON,
        eventKeys: [
          { key: "im.message.receive_v1", note: "Receive DM & group @mention messages (required)" },
          { key: "card.action.trigger", note: "Interactive HITL approval & form card callbacks" }
        ],
        commandCheatsheet: [
          { cmd: "/reins help", desc: "Show commands and live channel status" },
          { cmd: "/reins projects | /reins cd <project>", desc: "List or switch bound workspace" },
          { cmd: "/reins use codex|claude|ag", desc: "Switch default execution harness" },
          { cmd: "/reins project-group [name]", desc: "Create or bind a project-dedicated chat room" },
          { cmd: "/reins autoreview on|off", desc: "Toggle cross-harness Auto-Review" },
          { cmd: "/reins review-last | /reins doc", desc: "Trigger code review or export Docx summary" },
          { cmd: "/reins stop", desc: "Interrupt the active agent run" }
        ],
        defaultAiPrompt: buildFeishuAiPrompt({
          proxyPort: port,
          publicUrl: options?.publicUrl ?? null,
          lang: "en"
        })
      }
    };
  }
  return {
    cloudflare: {
      title: "Cloudflare Tunnel \u81EA\u4E3B\u516C\u7F51\u7A7F\u900F\u914D\u7F6E\u6307\u5357",
      subtitle: "\u65E0\u9700\u4FEE\u6539\u672C\u5730 T3 Code\uFF0C\u4E5F\u4E0D\u9700\u8981\u516C\u7F51 IP \u6216\u8DEF\u7531\u5668\u7AEF\u53E3\u8F6C\u53D1\u3002\u4F60\u53EF\u4EE5\u96F6\u914D\u7F6E\u79D2\u542F\u4E34\u65F6\u57DF\u540D\uFF0C\u6216\u7ED1\u5B9A\u81EA\u5DF1\u7684 Cloudflare \u6C38\u4E45\u57DF\u540D\u3002",
      modes: [
        {
          id: "quick",
          label: "\u65B9\u5F0F\u4E00\uFF1AQuick Tunnel \u96F6\u914D\u7F6E\u79D2\u542F\uFF08\u9002\u5408\u968F\u65F6\u4F53\u9A8C\uFF09",
          badge: "\u514D\u8D26\u53F7 \xB7 10\u79D2\u53EF\u7528",
          description: "\u65E0\u9700\u4EFB\u4F55 Cloudflare \u8D26\u53F7\uFF0C\u81EA\u52A8\u62C9\u53D6 cloudflared \u5E76\u751F\u6210\u4E34\u65F6 *.trycloudflare.com HTTPS \u7F51\u5740\u3002",
          steps: [
            {
              title: "1. \u5F00\u542F Access Key \u8BBF\u95EE\u5BC6\u94A5",
              summary: "\u516C\u7F51\u7A7F\u900F\u524D\u5148\u8BBE\u7F6E\u8BBF\u95EE\u5BC6\u94A5\uFF0C\u907F\u514D\u672A\u6388\u6743\u8BBF\u95EE\u3002",
              details: [
                "\u5728\u300CAccess Key \u8FDC\u7A0B\u5BC6\u94A5\u9501\u300D\u70B9\u51FB\u300C\u968F\u673A\u751F\u6210\u5BC6\u94A5\u300D\uFF0C\u6216\u8F93\u5165\u81EA\u5B9A\u4E49\u5BC6\u7801\u5E76\u5F00\u542F\u5F00\u5173\u3002"
              ]
            },
            {
              title: "2. \u9009\u62E9 Quick Tunnel \u5E76\u542F\u52A8",
              summary: "\u81EA\u52A8\u542F\u52A8 cloudflared \u6307\u5411\u672C\u5730\u4EE3\u7406\u7AEF\u53E3\u3002",
              details: [
                `\u6A21\u5F0F\u9009\u62E9\u300CQuick Tunnel\u300D\uFF0C\u4FDD\u5B58\u540E\u70B9\u51FB\u300C\u542F\u52A8\u96A7\u9053\u300D\uFF0C\u590D\u5236\u4E0A\u65B9\u751F\u6210\u7684 \`https://*.trycloudflare.com\` \u516C\u7F51\u5165\u53E3\u3002`
              ]
            }
          ]
        },
        {
          id: "named_dashboard",
          label: "\u65B9\u5F0F\u4E8C\uFF1AZero Trust \u7F51\u9875\u914D\u7F6E\u56FA\u5B9A\u57DF\u540D\uFF08\u63A8\u8350\u957F\u671F\u4F7F\u7528\uFF09",
          badge: "\u6C38\u4E45\u56FA\u5B9A\u57DF\u540D \xB7 \u514D\u8D39",
          description: "\u57DF\u540D\u6C38\u8FDC\u56FA\u5B9A\u4E0D\u53D8\uFF0C\u968F\u65F6\u968F\u5730\u5B89\u5168\u8BBF\u95EE\u5DE5\u4F5C\u7AD9\u4E0A\u7684 T3 Code\u3002",
          steps: [
            {
              title: "1. \u5728 Cloudflare Zero Trust \u521B\u5EFA Tunnel",
              summary: "\u767B\u5F55 Cloudflare Zero Trust \u63A7\u5236\u53F0\u521B\u5EFA\u8FDE\u63A5\u5668\u5E76\u62FF\u5230 Token\u3002",
              details: [
                "\u6253\u5F00 https://one.dash.cloudflare.com \u2192 `Networks` \u2192 `Tunnels` \u2192 `Create a tunnel`\uFF0C\u590D\u5236 `eyJh...` \u5F00\u5934\u7684 Tunnel Token\u3002"
              ]
            },
            {
              title: "2. \u7ED1\u5B9A Public Hostname \u5230\u672C\u5730\u4EE3\u7406\u7AEF\u53E3",
              summary: "\u628A\u81EA\u5B9A\u4E49\u4E8C\u7EA7\u57DF\u540D\u6307\u5411 127.0.0.1 \u56DE\u73AF\u7AEF\u53E3\u3002",
              details: [
                `\u5728 Public Hostname \u4E2D\u9009 HTTP\uFF0CURL \u586B\u5199 \`127.0.0.1:${port}\`\uFF08\u4E0D\u8981\u5199 localhost \u6216 [::1]\uFF1B\u63A8\u8350\u57DF\u540D\u683C\u5F0F\u5982 \`${suggestedExampleHost}\`\uFF09\u3002`
              ]
            },
            {
              title: "3. \u586B\u5165 T3 Reins \u5E76\u542F\u7528 Access Key",
              summary: "\u4FDD\u5B58 Token \u540E\u5373\u53EF\u957F\u671F\u7A33\u5B9A\u540E\u53F0\u4FDD\u6D3B\u3002",
              details: [
                "\u56DE\u5230\u672C\u9875\u9009\u300CNamed Tunnel\u300D\uFF0C\u7C98\u8D34 Token \u4E0E\u57DF\u540D\u5E76\u542F\u52A8\u96A7\u9053\u3002"
              ]
            }
          ]
        },
        {
          id: "named_cli",
          label: "\u65B9\u5F0F\u4E09\uFF1AAI \u4E00\u952E\u81EA\u52A8\u5316 / CLI \u914D\u7F6E",
          badge: "\u4E00\u952E Prompt",
          description: "\u4E0D\u60F3\u624B\u52A8\u70B9\u7F51\u9875\uFF1F\u590D\u5236\u4E00\u952E AI \u914D\u7F6E\u6307\u4EE4\uFF0C\u4EA4\u7ED9 Coding Agent \u81EA\u52A8\u5B8C\u6210\u96A7\u9053\u521B\u5EFA\u4E0E\u57DF\u540D\u89E3\u6790\u3002",
          steps: [
            {
              title: "\u590D\u5236 Prompt \u4EA4\u7ED9\u4EFB\u610F AI Agent \u6267\u884C",
              summary: "Agent \u4F1A\u6309\u987A\u5E8F\u5B8C\u6210\u767B\u5F55\u3001\u521B\u5EFA\u96A7\u9053\u3001DNS \u89E3\u6790\u4E0E\u8FDE\u901A\u6027\u68C0\u67E5\u3002",
              details: [
                "\u7C98\u8D34\u5230\u4F60\u7684 Agent \u4F1A\u8BDD\u4E2D\uFF0C\u4EC5\u5728 `cloudflared tunnel login` \u65F6\u5728\u6D4F\u89C8\u5668\u6388\u6743\u4E00\u6B21\u57DF\u540D\u5373\u53EF\u3002"
              ]
            }
          ]
        },
        {
          id: "external",
          label: "\u65B9\u5F0F\u56DB\uFF1A\u5DF2\u6709\u5916\u90E8\u53CD\u4EE3 / \u81EA\u5EFA\u96A7\u9053\uFF08BYO URL\uFF09",
          badge: "\u96F6\u8FDB\u7A0B\u6258\u7BA1",
          description: "\u5DF2\u6709 Tailscale Funnel\u3001FRP\u3001Nginx \u6216 Caddy \u65F6\u76F4\u63A5\u53CD\u4EE3\u5230\u672C\u5730\u7AEF\u53E3\u3002",
          steps: [
            {
              title: "\u5C06\u4F60\u7684\u53CD\u4EE3\u6307\u5411\u672C\u5730 T3 Reins \u7AEF\u53E3",
              summary: "\u7531 T3 Reins \u63D0\u4F9B Access Key \u9274\u6743\u9501\u4E0E Web UI/WS \u900F\u4F20\u3002",
              details: [
                `\u5C06\u5916\u90E8\u53CD\u4EE3\u76EE\u6807\u6307\u5411 \`http://127.0.0.1:${port}\`\uFF08\u652F\u6301 WebSocket Upgrade\uFF09\u3002`
              ]
            }
          ]
        }
      ],
      defaultAiPrompt: buildCloudflareAiPrompt({
        proxyPort: port,
        hostname: host,
        deviceSlug: slug,
        lang: "zh"
      })
    },
    feishu: {
      title: "\u98DE\u4E66\uFF08Lark\uFF09\u673A\u5668\u4EBA\u63A5\u5165\u70B9\u914D\u7F6E\u5F15\u5BFC",
      subtitle: "\u652F\u6301\u98DE\u4E66 WebSocket \u957F\u8FDE\u63A5\uFF08\u96F6\u516C\u7F51 IP \u4E5F\u80FD\u6536\u53D1\u6D88\u606F\u4E0E\u5361\u7247\u4EA4\u4E92\uFF09\uFF0C\u652F\u6301\u591A\u9879\u76EE\u7FA4\u7ED1\u5B9A\u3001\u6D41\u5F0F\u5361\u7247\u8F93\u51FA\u3001HITL \u5BA1\u6279\u6309\u94AE\u3001\u8DE8\u5F15\u64CE\u81EA\u52A8 Code Review \u4E0E\u4E91\u6587\u6863\u5BFC\u51FA\u3002",
      steps: [
        {
          title: "Step 1 \xB7 \u521B\u5EFA\u98DE\u4E66\u5E94\u7528\u5E76\u542F\u7528\u673A\u5668\u4EBA",
          summary: "\u83B7\u53D6 App ID \u4E0E App Secret\u3002",
          details: [
            "\u6253\u5F00\u98DE\u4E66\u5F00\u653E\u5E73\u53F0 https://open.feishu.cn/app \u521B\u5EFA\u300C\u4F01\u4E1A\u81EA\u5EFA\u5E94\u7528\u300D\uFF0C\u5728\u300C\u6DFB\u52A0\u5E94\u7528\u80FD\u529B\u300D\u542F\u7528\u300C\u673A\u5668\u4EBA\u300D\uFF0C\u590D\u5236 App ID \u4E0E App Secret\u3002"
          ]
        },
        {
          title: "Step 2 \xB7 \u4E00\u952E\u6279\u91CF\u5BFC\u5165\u6240\u9700\u6743\u9650\uFF08Scopes\uFF09",
          summary: "\u901A\u8FC7 JSON \u6279\u91CF\u5BFC\u5165 IM \u4E0E\u4E91\u6587\u6863\u6743\u9650\u3002",
          details: [
            "\u5728\u98DE\u4E66\u300C\u6743\u9650\u7BA1\u7406 \u2192 \u6279\u91CF\u5BFC\u5165/\u5BFC\u51FA\u6743\u9650\u300D\u7C98\u8D34\u4E00\u952E\u590D\u5236\u7684\u6743\u9650 JSON\u3002"
          ]
        },
        {
          title: "Step 3 \xB7 \u5728 T3 Reins \u5148\u5EFA\u8FDE\u63A5\u5E76\u70B9\u300C\u542F\u52A8\u300D",
          summary: "\u957F\u8FDE\u63A5\u6A21\u5F0F\u9700\u8981\u673A\u5668\u4EBA\u5148\u5728\u7EBF\uFF0C\u98DE\u4E66\u540E\u53F0\u624D\u80FD\u6821\u9A8C\u901A\u8FC7\u3002",
          details: [
            "\u5728\u4E0B\u65B9\u9762\u677F\u65B0\u5EFA `feishu` \u63A5\u5165\u70B9\u5E76\u70B9\u51FB\u300C\u542F\u52A8\u300D\uFF0C\u7B49\u5F85\u72B6\u6001\u53D8\u4E3A\u5728\u7EBF\u957F\u8FDE\u63A5 (`ws_connected`)\u3002"
          ]
        },
        {
          title: "Step 4 \xB7 \u914D\u7F6E\u98DE\u4E66\u4E8B\u4EF6\u8BA2\u9605\u4E0E\u5361\u7247\u56DE\u8C03",
          summary: "\u5F00\u542F WebSocket \u957F\u8FDE\u63A5\u4E8B\u4EF6 + \u5361\u7247\u4EA4\u4E92\u6309\u94AE\u56DE\u4F20\u3002",
          details: [
            "\u8FDB\u5165\u98DE\u4E66\u300C\u4E8B\u4EF6\u4E0E\u56DE\u8C03\u300D\u9009\u300C\u4F7F\u7528\u957F\u8FDE\u63A5\u63A5\u6536\u4E8B\u4EF6\u300D\u4FDD\u5B58\uFF0C\u6DFB\u52A0 `im.message.receive_v1` \u4E0E `card.action.trigger` \u540E\u53D1\u5E03\u7248\u672C\u3002"
          ]
        }
      ],
      permissionsJson: FEISHU_PERMISSIONS_JSON,
      eventKeys: [
        { key: "im.message.receive_v1", note: "\u63A5\u6536\u79C1\u804A\u548C\u7FA4\u804A @ \u673A\u5668\u4EBA\u6D88\u606F\uFF08\u5FC5\u9700\uFF09" },
        { key: "card.action.trigger", note: "\u5361\u7247\u6309\u94AE\u5BA1\u6279\uFF08\u6279\u51C6/\u62D2\u7EDD/\u591A\u9898\u8868\u5355/\u505C\u6B62\u4EFB\u52A1\uFF0C\u5F3A\u70C8\u63A8\u8350\uFF09" }
      ],
      commandCheatsheet: [
        { cmd: "/reins help", desc: "\u67E5\u770B\u6240\u6709\u98DE\u4E66\u6307\u4EE4\u4E0E\u5F53\u524D\u8FDE\u63A5\u72B6\u6001" },
        { cmd: "/reins projects | /reins cd <\u9879\u76EE>", desc: "\u67E5\u770B\u6216\u5207\u6362\u5F53\u524D\u804A\u5929\u7ED1\u5B9A\u7684\u9879\u76EE" },
        { cmd: "/reins use codex|claude|ag", desc: "\u5207\u6362\u9ED8\u8BA4\u6267\u884C\u5F15\u64CE\uFF08Harness\uFF09" },
        { cmd: "/reins project-group [\u9879\u76EE\u540D]", desc: "\u4E00\u952E\u521B\u5EFA\u6216\u7ED1\u5B9A\u8BE5\u9879\u76EE\u4E13\u5C5E\u98DE\u4E66\u5DE5\u4F5C\u7FA4" },
        { cmd: "/reins autoreview on|off", desc: "\u5F00\u542F\u4EFB\u52A1\u5B8C\u6210\u540E\u7684\u8DE8\u5F15\u64CE\u81EA\u52A8\u5BA1\u67E5\uFF08\u5982 Claude \u5B9E\u73B0 -> Codex Review\uFF09" },
        { cmd: "/reins review-last | /reins doc", desc: "\u624B\u5DE5\u89E6\u53D1\u4EE3\u7801\u5BA1\u67E5\uFF0C\u6216\u5BFC\u51FA\u5F53\u524D\u4F1A\u8BDD\u62A5\u544A\u5230\u98DE\u4E66\u4E91\u6587\u6863" },
        { cmd: "/reins stop", desc: "\u7ACB\u5373\u4E2D\u65AD\u5F53\u524D\u6B63\u5728\u8FD0\u884C\u7684 Agent \u4EFB\u52A1" }
      ],
      defaultAiPrompt: buildFeishuAiPrompt({
        proxyPort: port,
        publicUrl: options?.publicUrl ?? null,
        lang: "zh"
      })
    }
  };
}

// src/migrate/antigravity.ts
import * as NodeCrypto6 from "node:crypto";
import * as NodeFS2 from "node:fs";
import * as NodeOS from "node:os";
import * as NodePath3 from "node:path";
import * as NodeURL from "node:url";
import { DatabaseSync } from "node:sqlite";
function defaultAntigravityDir() {
  return NodePath3.join(NodeOS.homedir(), ".gemini", "antigravity");
}
function defaultOutputDir(dataDir) {
  const base = dataDir?.trim() ? NodePath3.resolve(dataDir.trim()) : process.env.T3_REINS_DATA_DIR?.trim() ? NodePath3.resolve(process.env.T3_REINS_DATA_DIR.trim()) : NodePath3.join(NodeOS.homedir(), ".t3-reins");
  return NodePath3.join(base, "antigravity-archive");
}
function isDirectory(dirPath) {
  try {
    return NodeFS2.statSync(dirPath).isDirectory();
  } catch {
    return false;
  }
}
function parseWorkspaceUris(raw, isWindows = process.platform === "win32") {
  if (!raw) return [];
  let items = [];
  if (Array.isArray(raw)) {
    items = raw.map((x) => String(x));
  } else {
    const str = String(raw).trim();
    if (!str) return [];
    try {
      const parsed = JSON.parse(str);
      if (Array.isArray(parsed)) {
        items = parsed.map((x) => String(x));
      } else if (typeof parsed === "string") {
        items = [parsed];
      } else {
        items = str.split(/[,\n]/);
      }
    } catch {
      items = str.split(/[,\n]/);
    }
  }
  const seen = /* @__PURE__ */ new Set();
  const normalized = [];
  for (const rawItem of items) {
    let p = rawItem.trim();
    if (!p) continue;
    if (p.startsWith("file://")) {
      try {
        p = NodeURL.fileURLToPath(p, { windows: isWindows });
      } catch {
        continue;
      }
    }
    const resolved = isWindows ? NodePath3.win32.normalize(p) : NodePath3.resolve(p);
    if (!seen.has(resolved)) {
      seen.add(resolved);
      normalized.push(resolved);
    }
  }
  return normalized;
}
function extractDatePrefix(rawTime) {
  const trimmed = rawTime.trim();
  const isoMatch = /^(\d{4}-\d{2}-\d{2})/.exec(trimmed);
  if (isoMatch) return isoMatch[1];
  const num = Number(trimmed);
  if (Number.isFinite(num) && num > 0) {
    const d = new Date(num > 1e12 ? num : num * 1e3);
    if (!Number.isNaN(d.getTime())) return d.toISOString().slice(0, 10);
  }
  return "unknown-date";
}
function sanitizeSegment(raw, maxLen = 64) {
  const cleaned = raw.normalize("NFKC").replace(/[\\/:*?"<>|\u0000-\u001f]+/g, "-").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^[.\-_]+|[.\-_]+$/g, "");
  if (!cleaned) return "untitled";
  return cleaned.slice(0, maxLen).replace(/[.\-_]+$/g, "") || "untitled";
}
function escapeMarkdownCell(text) {
  return text.replace(/\|/g, "\\|").replace(/\r?\n/g, " ").trim();
}
function stripUserRequestWrapper(content) {
  const match = /<USER_REQUEST>\s*([\s\S]*?)\s*<\/USER_REQUEST>/i.exec(content);
  const extracted = match ? match[1] : content;
  return extracted.replace(/^\s*<USER_REQUEST>\s*/i, "").replace(/\s*<\/USER_REQUEST>\s*$/i, "").replace(/<ADDITIONAL_METADATA>[\s\S]*?<\/ADDITIONAL_METADATA>/gi, "").replace(/<USER_SETTINGS_CHANGE>[\s\S]*?<\/USER_SETTINGS_CHANGE>/gi, "").trim();
}
function extractTurnsFromTranscript(transcriptPath) {
  if (!NodeFS2.existsSync(transcriptPath)) return [];
  const raw = NodeFS2.readFileSync(transcriptPath, "utf8");
  const turns = [];
  for (const line of raw.split("\n")) {
    const trimmedLine = line.trim();
    if (!trimmedLine) continue;
    let obj;
    try {
      obj = JSON.parse(trimmedLine);
    } catch {
      continue;
    }
    const source = typeof obj.source === "string" ? obj.source : "";
    const type = typeof obj.type === "string" ? obj.type : "";
    const createdAt = typeof obj.created_at === "string" ? obj.created_at : "";
    if (source === "USER_EXPLICIT" && type === "USER_INPUT") {
      const content = typeof obj.content === "string" ? stripUserRequestWrapper(obj.content) : "";
      if (content) {
        turns.push({ role: "User", timestamp: createdAt, text: content });
      }
      continue;
    }
    if (source === "MODEL" && type === "PLANNER_RESPONSE") {
      const content = typeof obj.content === "string" ? obj.content.trim() : "";
      if (content) {
        turns.push({ role: "Assistant", timestamp: createdAt, text: content });
      }
    }
  }
  return turns;
}
function queryFtsBodies(db, conversationId) {
  try {
    const rows = db.prepare(
      "SELECT user_body, agent_body FROM conversations_fts WHERE conversation_id = ? ORDER BY chunk_index ASC"
    ).all(conversationId);
    const userParts = [];
    const agentParts = [];
    for (const row of rows) {
      if (typeof row.user_body === "string" && row.user_body.trim()) {
        userParts.push(row.user_body.trim());
      }
      if (typeof row.agent_body === "string" && row.agent_body.trim()) {
        agentParts.push(row.agent_body.trim());
      }
    }
    return {
      userBody: userParts.join("\n\n").trim(),
      agentBody: agentParts.join("\n\n").trim()
    };
  } catch {
    return { userBody: "", agentBody: "" };
  }
}
function assignWorkspaceSlug(workspacePath, existsOnDisk, usedSlugs) {
  if (!workspacePath) {
    usedSlugs.add("_unassigned");
    return "_unassigned";
  }
  const base = sanitizeSegment(NodePath3.basename(workspacePath) || "root", 48);
  let candidate = base;
  if (usedSlugs.has(candidate)) {
    if (!existsOnDisk && !usedSlugs.has(`${base}-missing`)) {
      candidate = `${base}-missing`;
    } else {
      const shortHash = NodeCrypto6.createHash("sha1").update(workspacePath).digest("hex").slice(0, 6);
      candidate = `${base}-${shortHash}`;
    }
  }
  usedSlugs.add(candidate);
  return candidate;
}
function renderConversationMarkdown(input) {
  const { row, turns, fallbackUserBody, fallbackAgentBody, usedTranscript } = input;
  const title = row.title || row.conversationId;
  const lines = [
    `# ${title}`,
    "",
    `- **Conversation ID**: \`${row.conversationId}\``,
    `- **Last Modified**: ${row.lastModifiedTime || "unknown"}`,
    `- **Steps**: ${row.stepCount}`,
    `- **Workspaces**: ${row.workspaces.length > 0 ? row.workspaces.map((w) => `\`${w}\``).join(", ") : "_unassigned_"}`,
    `- **Source**: ${usedTranscript ? "transcript.jsonl" : "conversations_fts / preview fallback"}`,
    "",
    "---",
    ""
  ];
  if (turns.length > 0) {
    for (const turn of turns) {
      const ts = turn.timestamp ? ` (${turn.timestamp})` : "";
      lines.push(`## ${turn.role}${ts}`);
      lines.push("");
      lines.push(turn.text);
      lines.push("");
    }
    return lines.join("\n");
  }
  if (fallbackUserBody || fallbackAgentBody) {
    if (fallbackUserBody) {
      lines.push("## User (FTS Archive)");
      lines.push("");
      lines.push(fallbackUserBody);
      lines.push("");
    }
    if (fallbackAgentBody) {
      lines.push("## Assistant (FTS Archive)");
      lines.push("");
      lines.push(fallbackAgentBody);
      lines.push("");
    }
    return lines.join("\n");
  }
  if (row.preview.trim()) {
    lines.push("## Preview");
    lines.push("");
    lines.push(row.preview.trim());
    lines.push("");
    return lines.join("\n");
  }
  lines.push("_No textual conversation content recorded._");
  lines.push("");
  return lines.join("\n");
}
async function migrateAntigravity(options = {}) {
  const antigravityDir = NodePath3.resolve(options.antigravityDir?.trim() || defaultAntigravityDir());
  const projectsOnly = Boolean(options.projectsOnly);
  const archiveOnly = Boolean(options.archiveOnly);
  const dryRun = Boolean(options.dryRun);
  const outputDir = projectsOnly ? null : NodePath3.resolve(options.outputDir?.trim() || defaultOutputDir(options.dataDir));
  const dbPath = NodePath3.join(antigravityDir, "conversation_summaries.db");
  if (!NodeFS2.existsSync(dbPath)) {
    throw new Error(`\u672A\u627E\u5230 Antigravity \u5BF9\u8BDD\u7D22\u5F15\u6570\u636E\u5E93: ${dbPath}`);
  }
  const db = new DatabaseSync(dbPath, { readOnly: true });
  const errors = [];
  const createdProjects = [];
  const plannedProjects = [];
  const skippedExistingProjects = [];
  const skippedMissingProjects = [];
  try {
    const rawRows = db.prepare(
      `
        SELECT conversation_id, title, preview, step_count, last_modified_time, workspace_uris, status, source
        FROM conversation_summaries
        WHERE COALESCE(parent_conversation_id, '') = ''
        ORDER BY last_modified_time DESC
      `
    ).all();
    const conversations = rawRows.map((r) => ({
      conversationId: String(r.conversation_id ?? ""),
      title: String(r.title ?? "").trim(),
      preview: String(r.preview ?? "").trim(),
      stepCount: Number(r.step_count ?? 0),
      lastModifiedTime: String(r.last_modified_time ?? ""),
      workspaces: parseWorkspaceUris(r.workspace_uris),
      status: String(r.status ?? ""),
      source: String(r.source ?? "")
    }));
    const distinctWorkspacesSet = /* @__PURE__ */ new Set();
    for (const c of conversations) {
      for (const w of c.workspaces) {
        distinctWorkspacesSet.add(w);
      }
    }
    const distinctWorkspaces = Array.from(distinctWorkspacesSet);
    if (!archiveOnly) {
      if (!options.bridge) {
        throw new Error("\u672A\u63D0\u4F9B T3 Code RPC \u8FDE\u63A5\uFF0C\u65E0\u6CD5\u540C\u6B65\u9879\u76EE\uFF08\u53EF\u4F7F\u7528 --archive-only \u4EC5\u5BFC\u51FA\u5386\u53F2\u5F52\u6863\uFF09\u3002");
      }
      if (!options.bridge.createProject) {
        throw new Error("\u5F53\u524D T3Bridge \u5B9E\u73B0\u4E0D\u652F\u6301 createProject\u3002");
      }
      const existingProjects = await options.bridge.listProjects();
      const existingRoots = new Set(
        existingProjects.map((p) => p.workspaceRoot.trim()).filter(Boolean).map((p) => NodePath3.resolve(p))
      );
      for (const wsPath of distinctWorkspaces) {
        if (existingRoots.has(wsPath)) {
          skippedExistingProjects.push(wsPath);
          continue;
        }
        if (!isDirectory(wsPath)) {
          skippedMissingProjects.push(wsPath);
          continue;
        }
        const title = NodePath3.basename(wsPath) || wsPath;
        plannedProjects.push({ title, workspaceRoot: wsPath });
        if (dryRun) continue;
        try {
          const created = await options.bridge.createProject({ title, workspaceRoot: wsPath });
          createdProjects.push(created);
          existingRoots.add(NodePath3.resolve(created.workspaceRoot || wsPath));
        } catch (err) {
          errors.push({
            workspaceRoot: wsPath,
            message: err instanceof Error ? err.message : String(err)
          });
        }
      }
    }
    let exportedConversations = 0;
    let transcriptConversations = 0;
    let fallbackConversations = 0;
    let indexPath = null;
    if (!projectsOnly && outputDir) {
      const grouped = /* @__PURE__ */ new Map();
      for (const conv of conversations) {
        const key = conv.workspaces[0] ?? null;
        const list = grouped.get(key) ?? [];
        list.push(conv);
        grouped.set(key, list);
      }
      const usedSlugs = /* @__PURE__ */ new Set();
      const groupSummaries = [];
      if (!dryRun) {
        NodeFS2.mkdirSync(outputDir, { recursive: true });
      }
      const sortedGroups = Array.from(grouped.entries()).sort((a, b) => b[1].length - a[1].length);
      for (const [workspacePath, groupConvs] of sortedGroups) {
        const existsOnDisk = workspacePath ? isDirectory(workspacePath) : false;
        const slug = assignWorkspaceSlug(workspacePath, existsOnDisk, usedSlugs);
        const groupDir = NodePath3.join(outputDir, slug);
        groupSummaries.push({
          workspacePath,
          slug,
          existsOnDisk,
          count: groupConvs.length
        });
        if (!dryRun) {
          NodeFS2.mkdirSync(groupDir, { recursive: true });
        }
        const readmeRows = [];
        for (const conv of groupConvs) {
          const transcriptPath = NodePath3.join(
            antigravityDir,
            "brain",
            conv.conversationId,
            ".system_generated",
            "logs",
            "transcript.jsonl"
          );
          const turns = extractTurnsFromTranscript(transcriptPath);
          const usedTranscript = turns.length > 0;
          if (usedTranscript) {
            transcriptConversations += 1;
          } else {
            fallbackConversations += 1;
          }
          let fallbackUserBody = "";
          let fallbackAgentBody = "";
          if (!usedTranscript) {
            const fts = queryFtsBodies(db, conv.conversationId);
            fallbackUserBody = fts.userBody;
            fallbackAgentBody = fts.agentBody;
          }
          const datePrefix = extractDatePrefix(conv.lastModifiedTime);
          const id8 = conv.conversationId.slice(0, 8) || "unknown";
          const safeTitle = sanitizeSegment(conv.title || conv.preview.slice(0, 48) || "conversation", 56);
          const fileName = `${datePrefix}-${id8}-${safeTitle}.md`;
          const filePath = NodePath3.join(groupDir, fileName);
          if (!dryRun) {
            const md = renderConversationMarkdown({
              row: conv,
              turns,
              fallbackUserBody,
              fallbackAgentBody,
              usedTranscript
            });
            NodeFS2.writeFileSync(filePath, md, "utf8");
          }
          exportedConversations += 1;
          const displayTitle = escapeMarkdownCell(conv.title || "(untitled)");
          readmeRows.push(
            `| ${datePrefix} | [${displayTitle}](./${fileName}) | ${conv.stepCount} | \`${conv.conversationId.slice(0, 8)}\` |`
          );
        }
        if (!dryRun) {
          const readmeContent = [
            `# Antigravity Archive \u2014 ${workspacePath ?? "Unassigned"}`,
            "",
            `- **Workspace Path**: ${workspacePath ? `\`${workspacePath}\`` : "_none_"}`,
            `- **Directory Exists On Disk**: ${workspacePath ? existsOnDisk ? "Yes" : "No (skipped T3 Code project creation)" : "N/A"}`,
            `- **Conversations**: ${groupConvs.length}`,
            "",
            "| Date | Title | Steps | ID |",
            "| --- | --- | ---: | --- |",
            ...readmeRows,
            ""
          ].join("\n");
          NodeFS2.writeFileSync(NodePath3.join(groupDir, "README.md"), readmeContent, "utf8");
        }
      }
      if (!dryRun) {
        indexPath = NodePath3.join(outputDir, "INDEX.md");
        const indexLines = [
          "# Antigravity \u2192 T3 Code Archive Index",
          "",
          `- **Exported At**: ${(/* @__PURE__ */ new Date()).toISOString()}`,
          `- **Source Database**: \`${dbPath}\` (read-only)`,
          `- **Top-Level Conversations**: ${exportedConversations} (${transcriptConversations} full transcripts, ${fallbackConversations} FTS/preview fallback)`,
          `- **T3 Code Projects Created**: ${createdProjects.length}`,
          `- **Already in T3 Code (Skipped)**: ${skippedExistingProjects.length}`,
          `- **Missing on Disk (Skipped Project Creation)**: ${skippedMissingProjects.length}`,
          "",
          "## How to continue a past Antigravity conversation in T3 Code",
          "",
          "Open any project in T3 Code, start a new thread, and tell the agent:",
          "",
          "```text",
          `\u8BF7\u5148\u9605\u8BFB ${outputDir}/<project>/<conversation>.md \u91CC\u7684\u5386\u53F2\u5BF9\u8BDD\u4E0A\u4E0B\u6587\uFF0C\u7136\u540E\u5728\u6B64\u57FA\u7840\u4E0A\u7EE7\u7EED\u5B8C\u6210\u4EFB\u52A1\u3002`,
          "```",
          "",
          "## Workspaces",
          "",
          "| Folder | Workspace Path | Exists | Conversations | Index |",
          "| --- | --- | --- | ---: | --- |",
          ...groupSummaries.map((g) => {
            const ws = g.workspacePath ? `\`${escapeMarkdownCell(g.workspacePath)}\`` : "_unassigned_";
            const existsLabel = g.workspacePath ? g.existsOnDisk ? "Yes" : "No" : "N/A";
            return `| \`${g.slug}\` | ${ws} | ${existsLabel} | ${g.count} | [README.md](./${g.slug}/README.md) |`;
          }),
          ""
        ];
        NodeFS2.writeFileSync(indexPath, indexLines.join("\n"), "utf8");
      }
    }
    return {
      antigravityDir,
      outputDir,
      dryRun,
      projectsOnly,
      archiveOnly,
      totalConversations: conversations.length,
      distinctWorkspaces,
      createdProjects,
      plannedProjects,
      skippedExistingProjects,
      skippedMissingProjects,
      exportedConversations,
      transcriptConversations,
      fallbackConversations,
      indexPath,
      errors
    };
  } finally {
    db.close();
  }
}

// src/proxy.ts
import * as NodeFS3 from "node:fs";
import * as NodeHttp from "node:http";
import * as NodeHttps from "node:https";
import * as NodePath4 from "node:path";
import * as NodeUrl from "node:url";

// node_modules/.pnpm/ws@8.23.1/node_modules/ws/wrapper.mjs
var import_stream = __toESM(require_stream(), 1);
var import_extension = __toESM(require_extension(), 1);
var import_permessage_deflate = __toESM(require_permessage_deflate(), 1);
var import_receiver = __toESM(require_receiver(), 1);
var import_sender = __toESM(require_sender(), 1);
var import_subprotocol = __toESM(require_subprotocol(), 1);
var import_websocket = __toESM(require_websocket(), 1);
var import_websocket_server = __toESM(require_websocket_server(), 1);
var wrapper_default = import_websocket.default;

// src/ui/panelHtml.ts
function renderLoginPageHtml(options) {
  const bootPayload = JSON.stringify({
    nextPath: options.nextPath || "/",
    publicUrl: options.publicUrl ?? null,
    accessKeyEnabled: Boolean(options.accessKeyEnabled)
  });
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>T3 Reins \xB7 Access Key Gate</title>
  <link rel="stylesheet" href="/reins/assets/theme.css" />
</head>
<body>
  <div id="root"></div>
  <script>window.__REINS_LOGIN__ = ${bootPayload};</script>
  <script src="/reins/assets/reins-login.js" defer></script>
</body>
</html>`;
}
function renderControlPanelHtml() {
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>T3 Reins \xB7 SuperAgent Control Plane</title>
  <link rel="stylesheet" href="/reins/assets/theme.css" />
</head>
<body>
  <div id="root"></div>
  <script>window.__REINS_BOOT__ = { ready: true };</script>
  <script src="/reins/assets/reins-app.js" defer></script>
</body>
</html>`;
}

// src/proxy.ts
var MAX_BODY_BYTES = 4 * 1024 * 1024;
var DIST_UI_DIR = NodePath4.resolve(
  NodePath4.dirname(NodeUrl.fileURLToPath(import.meta.url)),
  "..",
  "dist",
  "ui"
);
var ASSET_MIME_TYPES = {
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".html": "text/html; charset=utf-8"
};
var VALID_CLOSE_CODE = (code) => code === 1e3 || code >= 1001 && code <= 4999 && code !== 1004 && code !== 1005 && code !== 1006 && code !== 1015;
function isLoopbackIp(raw) {
  if (!raw) return false;
  const addr = raw.trim().toLowerCase();
  return addr === "127.0.0.1" || addr === "::1" || addr === "::ffff:127.0.0.1";
}
function isLoopbackHost(hostHeader) {
  if (!hostHeader) return true;
  const bare = hostHeader.split(":")[0]?.toLowerCase().replace(/^\[|\]$/g, "") ?? "";
  return bare === "127.0.0.1" || bare === "localhost" || bare === "::1";
}
function isRemoteRequest(req) {
  const h = req.headers;
  if (h["cf-connecting-ip"] || h["x-forwarded-for"] || h["x-forwarded-host"]) {
    return true;
  }
  if (h["x-reins-simulate-remote"] === "1" || h["x-reins-simulate-remote"] === "true") {
    return true;
  }
  if (!isLoopbackIp(req.socket?.remoteAddress)) {
    return true;
  }
  if (!isLoopbackHost(h.host)) {
    return true;
  }
  return false;
}
function getClientIp(req) {
  const cf = req.headers["cf-connecting-ip"];
  if (typeof cf === "string" && cf.trim()) return cf.trim();
  const xff = req.headers["x-forwarded-for"];
  if (typeof xff === "string" && xff.trim()) return xff.split(",")[0].trim();
  return req.socket?.remoteAddress ?? "unknown";
}
async function readRequestBody(req, maxBytes = MAX_BODY_BYTES) {
  return await new Promise((resolve7, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error("Request body too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      resolve7(Buffer.concat(chunks).toString("utf8"));
    });
    req.on("error", (err) => reject(err));
  });
}
async function readJsonBody(req) {
  const raw = await readRequestBody(req);
  if (!raw.trim()) return {};
  return JSON.parse(raw);
}
function sendJson(res, status, body) {
  const data = JSON.stringify(body);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(data);
}
function sendHtml(res, status, html) {
  res.writeHead(status, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(html);
}
function acceptsHtml(req) {
  const accept = req.headers.accept ?? "";
  return accept.includes("text/html") || accept.includes("*/*");
}
function explicitlyRequestsHtml(req) {
  return (req.headers.accept ?? "").includes("text/html");
}
function isNativeT3ClientRequest(req, pathname, url) {
  if (pathname.startsWith("/.well-known/")) return true;
  if (pathname === "/oauth/token") return true;
  if (pathname === "/api/auth/session" && !explicitlyRequestsHtml(req)) return true;
  if (req.headers.authorization || req.headers.dpop) return true;
  if (url.searchParams.has("wsTicket")) return true;
  return false;
}
function rewriteReferer(rawReferer, targetOrigin) {
  if (!rawReferer) return void 0;
  try {
    const u = new URL(rawReferer);
    return `${targetOrigin}${u.pathname}${u.search}`;
  } catch {
    return targetOrigin;
  }
}
var ReinsProxyServer = class {
  host;
  requestedPort;
  actualPort;
  t3Client;
  tunnel;
  accessKey;
  entries;
  daemon;
  server;
  wss;
  constructor(options) {
    this.host = options.host ?? "127.0.0.1";
    this.requestedPort = options.port;
    this.actualPort = options.port;
    this.t3Client = options.t3Client;
    this.tunnel = options.tunnel;
    this.accessKey = options.accessKey;
    this.entries = options.entries;
    this.daemon = options.daemon ?? null;
    this.wss = new import_websocket_server.default({ noServer: true });
    this.server = NodeHttp.createServer((req, res) => {
      void this.handleHttpRequest(req, res);
    });
    this.server.on("upgrade", (req, socket, head) => {
      this.handleUpgrade(req, socket, head);
    });
  }
  getPort() {
    return this.actualPort;
  }
  getProxyOrigin() {
    return `http://${this.host}:${this.actualPort}`;
  }
  async listen() {
    await new Promise((resolve7, reject) => {
      const onError = (err) => {
        this.server.off("error", onError);
        reject(err);
      };
      this.server.once("error", onError);
      this.server.listen(this.requestedPort, this.host, () => {
        this.server.off("error", onError);
        const addr = this.server.address();
        if (addr && typeof addr !== "string") {
          this.actualPort = addr.port;
          this.tunnel.setLocalPort(this.actualPort);
        }
        resolve7();
      });
    });
    return this.actualPort;
  }
  async close() {
    for (const client of this.wss.clients) {
      try {
        client.terminate();
      } catch {
      }
    }
    this.wss.close();
    await new Promise((resolve7) => {
      this.server.close(() => resolve7());
    });
  }
  isSessionAuthorized(req) {
    if (!this.accessKey.isLoginEnabled()) return true;
    if (!isRemoteRequest(req)) return true;
    const cookies = parseCookieHeader(req.headers.cookie);
    return this.accessKey.verifySessionToken(cookies[REINS_SESSION_COOKIE_NAME]);
  }
  async handleHttpRequest(req, res) {
    const rawUrl = req.url || "/";
    let url;
    try {
      url = new URL(rawUrl, this.getProxyOrigin());
    } catch {
      sendJson(res, 400, { error: "Invalid request URL" });
      return;
    }
    const pathname = url.pathname;
    const method = (req.method || "GET").toUpperCase();
    try {
      const feishuHookMatch = /^\/api\/hooks\/(?:openreins\/)?feishu\/([^/]+)\/?$/.exec(pathname);
      if (feishuHookMatch && method === "POST") {
        const entryId = decodeURIComponent(feishuHookMatch[1]);
        const rawBody = await readRequestBody(req);
        const result = await this.entries.handleFeishuWebhook(entryId, rawBody);
        sendJson(res, result.status, result.body);
        return;
      }
      const entryHookMatch = /^\/api\/hooks\/(?:openreins\/)?entry\/([^/]+)\/?$/.exec(pathname);
      if (entryHookMatch && method === "POST") {
        const entryId = decodeURIComponent(entryHookMatch[1]);
        const rawBody = await readRequestBody(req);
        const result = await this.entries.handleGenericWebhook(
          entryId,
          rawBody,
          req.headers.authorization
        );
        sendJson(res, result.status, result.body);
        return;
      }
      if (pathname.startsWith("/reins/assets/") && method === "GET") {
        const rel = pathname.slice("/reins/assets/".length);
        const safePath = NodePath4.resolve(DIST_UI_DIR, decodeURIComponent(rel));
        if (safePath.startsWith(DIST_UI_DIR + NodePath4.sep) && NodeFS3.existsSync(safePath) && NodeFS3.statSync(safePath).isFile()) {
          const ext = NodePath4.extname(safePath).toLowerCase();
          res.writeHead(200, {
            "Content-Type": ASSET_MIME_TYPES[ext] || "application/octet-stream",
            "Cache-Control": "no-cache"
          });
          NodeFS3.createReadStream(safePath).pipe(res);
          return;
        }
        sendJson(res, 404, { error: "UI asset not found" });
        return;
      }
      if (pathname === "/reins/login" && method === "GET") {
        const nextPath = url.searchParams.get("next") || "/";
        sendHtml(
          res,
          200,
          renderLoginPageHtml({
            nextPath: nextPath.startsWith("/") ? nextPath : "/",
            publicUrl: this.tunnel.getStatus().publicUrl,
            accessKeyEnabled: this.accessKey.isLoginEnabled()
          })
        );
        return;
      }
      if (pathname === "/api/reins/auth/login" && method === "POST") {
        const body = await readJsonBody(req);
        const issued = this.accessKey.verifyAndIssueSession(
          String(body.key ?? ""),
          getClientIp(req)
        );
        const isHttps = req.headers["x-forwarded-proto"] === "https" || Boolean(req.socket?.encrypted);
        const secureAttr = isHttps ? "; Secure" : "";
        const cookieVal = `${issued.cookieName}=${encodeURIComponent(issued.token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000${secureAttr}`;
        res.writeHead(200, {
          "Content-Type": "application/json; charset=utf-8",
          "Set-Cookie": cookieVal,
          "Cache-Control": "no-store"
        });
        res.end(JSON.stringify({ ok: true }));
        return;
      }
      if (pathname === "/api/reins/auth/logout" && method === "POST") {
        res.writeHead(200, {
          "Content-Type": "application/json; charset=utf-8",
          "Set-Cookie": `${REINS_SESSION_COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`,
          "Cache-Control": "no-store"
        });
        res.end(JSON.stringify({ ok: true }));
        return;
      }
      const cookies = parseCookieHeader(req.headers.cookie);
      const hasValidReinsCookie = this.accessKey.verifySessionToken(
        cookies[REINS_SESSION_COOKIE_NAME]
      );
      const nativeClient = isNativeT3ClientRequest(req, pathname, url);
      if (!this.isSessionAuthorized(req) && !nativeClient) {
        if (pathname.startsWith("/api/") || method !== "GET" || !acceptsHtml(req)) {
          sendJson(res, 401, { error: "Access Key required", code: "access_key_required" });
          return;
        }
        const nextParam = encodeURIComponent(`${pathname}${url.search}`);
        res.writeHead(302, { Location: `/reins/login?next=${nextParam}` });
        res.end();
        return;
      }
      if (pathname === "/reins" || pathname === "/reins/") {
        sendHtml(res, 200, renderControlPanelHtml());
        return;
      }
      if (pathname.startsWith("/api/reins/")) {
        await this.handleReinsApi(req, res, url, method);
        return;
      }
      const passthroughNative = Boolean(req.headers.authorization || req.headers.dpop || url.searchParams.has("wsTicket")) || nativeClient && !hasValidReinsCookie;
      await this.proxyHttpRequest(req, res, rawUrl, passthroughNative);
    } catch (err) {
      if (err instanceof AccessKeyAuthError) {
        sendJson(res, err.statusCode, { error: err.message, code: err.code });
        return;
      }
      if (err instanceof EntryNotFoundError) {
        sendJson(res, 404, { error: err.message, code: err.code });
        return;
      }
      if (err instanceof EntryValidationError) {
        sendJson(res, 400, { error: err.message, code: err.code });
        return;
      }
      sendJson(res, 500, { error: err instanceof Error ? err.message : String(err) });
    }
  }
  async handleReinsApi(req, res, url, method) {
    const pathname = url.pathname;
    if (pathname === "/api/reins/status" && method === "GET") {
      const initialT3 = await this.t3Client.getDiscoveryStatus();
      const projects = initialT3.connected ? await this.t3Client.listProjects().catch(() => []) : [];
      const providers = initialT3.connected ? await this.t3Client.listProviders(false).catch(() => []) : [];
      const t3 = await this.t3Client.getDiscoveryStatus();
      sendJson(res, 200, {
        proxyOrigin: this.getProxyOrigin(),
        t3: {
          ...t3,
          projectCount: projects.length,
          providerCount: providers.length
        },
        tunnel: this.tunnel.getStatus(),
        accessKey: this.accessKey.getStatus(),
        service: this.daemon ? this.daemon.getStatus() : null,
        projects,
        providers
      });
      return;
    }
    if (pathname === "/api/reins/service/status" && method === "GET") {
      if (!this.daemon) {
        sendJson(res, 501, { error: "Daemon manager is unavailable in this mode." });
        return;
      }
      sendJson(res, 200, this.daemon.getStatus());
      return;
    }
    if (pathname === "/api/reins/service/logs" && method === "GET") {
      if (!this.daemon) {
        sendJson(res, 501, { error: "Daemon manager is unavailable in this mode." });
        return;
      }
      const lines = Number(url.searchParams.get("lines") || 80);
      sendJson(res, 200, this.daemon.readRecentLogs(Number.isFinite(lines) ? lines : 80));
      return;
    }
    if (pathname === "/api/reins/service/install" && method === "POST") {
      if (!this.daemon) {
        sendJson(res, 501, { error: "Daemon manager is unavailable in this mode." });
        return;
      }
      const body = await readJsonBody(req);
      const status = await this.daemon.install({
        port: body.port ?? this.actualPort,
        host: this.host,
        t3Origin: body.t3Origin !== void 0 ? body.t3Origin : this.t3Client.getConfiguredOrigin()
      });
      sendJson(res, 200, status);
      return;
    }
    if (pathname === "/api/reins/service/uninstall" && method === "POST") {
      if (!this.daemon) {
        sendJson(res, 501, { error: "Daemon manager is unavailable in this mode." });
        return;
      }
      const current = this.daemon.getStatus();
      const isSelf = current.pid === process.pid;
      if (isSelf) {
        sendJson(res, 200, { ...current, installed: false, running: false, uninstalling: true });
        setTimeout(() => {
          void this.daemon?.uninstall();
        }, 150);
      } else {
        sendJson(res, 200, await this.daemon.uninstall());
      }
      return;
    }
    if (pathname === "/api/reins/service/restart" && method === "POST") {
      if (!this.daemon) {
        sendJson(res, 501, { error: "Daemon manager is unavailable in this mode." });
        return;
      }
      const current = this.daemon.getStatus();
      const isSelf = current.pid === process.pid;
      if (isSelf) {
        sendJson(res, 200, { ...current, restarting: true });
        setTimeout(() => {
          void this.daemon?.restart();
        }, 150);
      } else {
        sendJson(res, 200, await this.daemon.restart());
      }
      return;
    }
    if (pathname === "/api/reins/t3/pair" && method === "POST") {
      const body = await readJsonBody(req);
      const t3 = await this.t3Client.pair(String(body.pairingInput ?? ""), body.origin ?? null);
      sendJson(res, 200, { t3 });
      return;
    }
    if (pathname === "/api/reins/t3/disconnect" && method === "POST") {
      await this.t3Client.disconnect();
      sendJson(res, 200, { t3: await this.t3Client.getDiscoveryStatus() });
      return;
    }
    if (pathname === "/api/reins/t3/mobile-pairing-link" && method === "POST") {
      const body = await readJsonBody(req);
      const baseUrl = body.publicBaseUrl?.trim() || this.tunnel.getStatus().publicUrl;
      if (!baseUrl) {
        sendJson(res, 400, {
          error: "\u5C1A\u672A\u68C0\u6D4B\u5230\u751F\u6548\u4E2D\u7684\u516C\u7F51\u96A7\u9053\u57DF\u540D\uFF0C\u8BF7\u5148\u5728\u4E0B\u65B9\u914D\u7F6E\u5E76\u542F\u52A8 Cloudflare \u96A7\u9053\u3002"
        });
        return;
      }
      sendJson(res, 200, await this.t3Client.createMobilePairingLink(baseUrl, body.label));
      return;
    }
    if (pathname === "/api/reins/tunnel" && method === "GET") {
      sendJson(res, 200, this.tunnel.getStatus());
      return;
    }
    if (pathname === "/api/reins/tunnel" && method === "PUT") {
      const body = await readJsonBody(req);
      const status = await this.tunnel.configure(body);
      sendJson(res, 200, status);
      return;
    }
    if (pathname === "/api/reins/tunnel/start" && method === "POST") {
      sendJson(res, 200, await this.tunnel.start());
      return;
    }
    if (pathname === "/api/reins/tunnel/stop" && method === "POST") {
      sendJson(res, 200, await this.tunnel.stop());
      return;
    }
    if (pathname === "/api/reins/tunnel/install-cloudflared" && method === "POST") {
      sendJson(res, 200, await this.tunnel.installCloudflared());
      return;
    }
    if (pathname === "/api/reins/tunnel/prompt" && method === "GET") {
      const modeRaw = url.searchParams.get("mode");
      const mode = modeRaw === "quick" ? "quick" : "named";
      const lang = url.searchParams.get("lang") === "en" ? "en" : "zh";
      const tun = this.tunnel.getStatus();
      const hostname = url.searchParams.get("hostname") || tun.namedHostname;
      sendJson(res, 200, {
        prompt: buildCloudflareAiPrompt({
          proxyPort: this.actualPort,
          hostname,
          deviceSlug: tun.deviceSlug,
          mode,
          lang
        })
      });
      return;
    }
    if (pathname === "/api/reins/access-key/configure" && method === "POST") {
      const body = await readJsonBody(req);
      sendJson(res, 200, this.accessKey.configure(body));
      return;
    }
    if (pathname === "/api/reins/guides" && method === "GET") {
      const tun = this.tunnel.getStatus();
      const lang = url.searchParams.get("lang") === "en" ? "en" : "zh";
      sendJson(
        res,
        200,
        buildSetupGuides({
          proxyPort: this.actualPort,
          hostname: tun.namedHostname,
          deviceSlug: tun.deviceSlug,
          publicUrl: tun.publicUrl,
          lang
        })
      );
      return;
    }
    if (pathname === "/api/reins/entries/schemas" && method === "GET") {
      const lang = url.searchParams.get("lang") === "en" ? "en" : "zh";
      sendJson(res, 200, { schemas: this.entries.listSchemas(lang) });
      return;
    }
    if (pathname === "/api/reins/entries" && method === "GET") {
      sendJson(res, 200, { entries: this.entries.list() });
      return;
    }
    if (pathname === "/api/reins/entries" && method === "POST") {
      const body = await readJsonBody(req);
      sendJson(res, 201, this.entries.create(body));
      return;
    }
    const entryActionMatch = /^\/api\/reins\/entries\/([^/]+)(?:\/([a-z-]+))?\/?$/.exec(pathname);
    if (entryActionMatch) {
      const id = decodeURIComponent(entryActionMatch[1]);
      const sub = entryActionMatch[2];
      if (!sub && method === "PUT") {
        const body = await readJsonBody(req);
        sendJson(res, 200, { entry: await this.entries.update({ ...body, id }) });
        return;
      }
      if (!sub && method === "DELETE") {
        sendJson(res, 200, { deleted: await this.entries.remove(id) });
        return;
      }
      if (sub === "start" && method === "POST") {
        sendJson(res, 200, { entry: await this.entries.update({ id, enabled: true }) });
        return;
      }
      if (sub === "stop" && method === "POST") {
        sendJson(res, 200, { entry: await this.entries.update({ id, enabled: false }) });
        return;
      }
      if (sub === "rotate-secret" && method === "POST") {
        sendJson(res, 200, { secret: this.entries.rotateSecret(id) });
        return;
      }
      if (sub === "inspect" && method === "GET") {
        sendJson(res, 200, this.entries.inspect(id));
        return;
      }
      if (sub === "simulate" && method === "POST") {
        const body = await readJsonBody(req);
        sendJson(res, 200, this.entries.simulate(id, body.text));
        return;
      }
      if (sub === "replay" && method === "POST") {
        const body = await readJsonBody(req);
        sendJson(res, 200, { delivery: this.entries.replayDelivery(id, String(body.deliveryId ?? "")) });
        return;
      }
    }
    sendJson(res, 404, { error: `Unknown API route: ${method} ${pathname}` });
  }
  async proxyHttpRequest(req, res, rawUrl, passthroughNative = false) {
    const targetOrigin = this.t3Client.getEffectiveOrigin();
    if (!targetOrigin) {
      if (acceptsHtml(req)) {
        res.writeHead(302, { Location: "/reins" });
        res.end();
      } else {
        sendJson(res, 503, { error: "Local T3 Code server is not discovered or paired yet." });
      }
      return;
    }
    const targetUrl = new URL(rawUrl, targetOrigin);
    const headers = {};
    for (const [k, v] of Object.entries(req.headers)) {
      if (v === void 0) continue;
      const lower = k.toLowerCase();
      if (lower === "connection" || lower === "keep-alive" || lower === "x-reins-simulate-remote") {
        continue;
      }
      headers[k] = v;
    }
    if (passthroughNative) {
      if (!headers["x-forwarded-proto"]) {
        const encrypted = Boolean(req.socket?.encrypted);
        if (encrypted) headers["x-forwarded-proto"] = "https";
      }
    } else {
      headers.host = targetUrl.host;
      if (headers.origin) headers.origin = targetUrl.origin;
      if (headers.referer) headers.referer = rewriteReferer(String(headers.referer), targetUrl.origin) ?? targetUrl.origin;
      const token = this.t3Client.getStoredAccessToken();
      if (token && !headers.authorization) {
        headers.authorization = `Bearer ${token}`;
      }
    }
    const transport = targetUrl.protocol === "https:" ? NodeHttps : NodeHttp;
    await new Promise((resolve7) => {
      const upstreamReq = transport.request(
        targetUrl,
        {
          method: req.method,
          headers
        },
        (upstreamRes) => {
          const outHeaders = {};
          for (const [k, v] of Object.entries(upstreamRes.headers)) {
            if (v !== void 0) {
              outHeaders[k] = v;
            }
          }
          res.writeHead(upstreamRes.statusCode ?? 502, outHeaders);
          upstreamRes.pipe(res);
          upstreamRes.on("end", () => resolve7());
        }
      );
      upstreamReq.on("error", (err) => {
        if (!res.headersSent) {
          sendJson(res, 502, { error: `T3 Code upstream error: ${err.message}` });
        } else {
          res.end();
        }
        resolve7();
      });
      req.pipe(upstreamReq);
    });
  }
  handleUpgrade(req, socket, head) {
    const rawUrl = req.url || "/";
    let reqParsedUrl;
    try {
      reqParsedUrl = new URL(rawUrl, this.getProxyOrigin());
    } catch {
      socket.write("HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n");
      socket.destroy();
      return;
    }
    const nativeWs = isNativeT3ClientRequest(req, reqParsedUrl.pathname, reqParsedUrl);
    if (!this.isSessionAuthorized(req) && !nativeWs) {
      socket.write("HTTP/1.1 401 Unauthorized\r\nConnection: close\r\n\r\n");
      socket.destroy();
      return;
    }
    const targetOrigin = this.t3Client.getEffectiveOrigin();
    if (!targetOrigin) {
      socket.write("HTTP/1.1 503 Service Unavailable\r\nConnection: close\r\n\r\n");
      socket.destroy();
      return;
    }
    const httpTarget = new URL(rawUrl, targetOrigin);
    const wsProtocol = httpTarget.protocol === "https:" ? "wss:" : "ws:";
    const wsTargetUrl = `${wsProtocol}//${httpTarget.host}${httpTarget.pathname}${httpTarget.search}`;
    const upstreamHeaders = {};
    if (nativeWs) {
      if (req.headers.host) upstreamHeaders.Host = req.headers.host;
      if (req.headers["x-forwarded-proto"]) {
        upstreamHeaders["X-Forwarded-Proto"] = String(req.headers["x-forwarded-proto"]);
      }
      if (req.headers.origin) upstreamHeaders.Origin = req.headers.origin;
      if (req.headers.dpop) upstreamHeaders.DPoP = String(req.headers.dpop);
      if (req.headers.authorization) upstreamHeaders.Authorization = req.headers.authorization;
    } else {
      upstreamHeaders.Host = httpTarget.host;
      upstreamHeaders.Origin = httpTarget.origin;
      if (req.headers.cookie) {
        upstreamHeaders.Cookie = req.headers.cookie;
      }
      const token = this.t3Client.getStoredAccessToken();
      if (token) {
        upstreamHeaders.Authorization = `Bearer ${token}`;
      } else if (req.headers.authorization) {
        upstreamHeaders.Authorization = req.headers.authorization;
      }
    }
    const subprotocols = typeof req.headers["sec-websocket-protocol"] === "string" ? req.headers["sec-websocket-protocol"].split(",").map((s) => s.trim()).filter(Boolean) : void 0;
    this.wss.handleUpgrade(req, socket, head, (clientWs) => {
      const upstreamWs = new wrapper_default(wsTargetUrl, subprotocols, { headers: upstreamHeaders });
      const pendingFromClient = [];
      let upstreamOpen = false;
      upstreamWs.on("open", () => {
        upstreamOpen = true;
        for (const msg of pendingFromClient) {
          upstreamWs.send(msg.data, { binary: msg.isBinary });
        }
        pendingFromClient.length = 0;
      });
      upstreamWs.on("message", (data, isBinary) => {
        if (clientWs.readyState === wrapper_default.OPEN) {
          clientWs.send(data, { binary: isBinary });
        }
      });
      clientWs.on("message", (data, isBinary) => {
        if (upstreamOpen && upstreamWs.readyState === wrapper_default.OPEN) {
          upstreamWs.send(data, { binary: isBinary });
        } else {
          pendingFromClient.push({ data, isBinary });
        }
      });
      upstreamWs.on("ping", (data) => {
        if (clientWs.readyState === wrapper_default.OPEN) clientWs.ping(data);
      });
      clientWs.on("ping", (data) => {
        if (upstreamWs.readyState === wrapper_default.OPEN) upstreamWs.ping(data);
      });
      upstreamWs.on("close", (code, reason) => {
        if (clientWs.readyState === wrapper_default.OPEN) {
          clientWs.close(VALID_CLOSE_CODE(code) ? code : 1e3, reason?.toString());
        }
      });
      clientWs.on("close", (code, reason) => {
        if (upstreamWs.readyState === wrapper_default.OPEN || upstreamWs.readyState === wrapper_default.CONNECTING) {
          upstreamWs.close(VALID_CLOSE_CODE(code) ? code : 1e3, reason?.toString());
        }
      });
      upstreamWs.on("error", () => {
        if (clientWs.readyState === wrapper_default.OPEN) clientWs.close(1011, "Upstream WS error");
      });
      clientWs.on("error", () => {
        if (upstreamWs.readyState === wrapper_default.OPEN) upstreamWs.close(1011, "Client WS error");
      });
    });
  }
};

// src/service/daemon.ts
import * as NodeChildProcess2 from "node:child_process";
import * as NodeFS4 from "node:fs";
import * as NodeOS2 from "node:os";
import * as NodePath5 from "node:path";
var LAUNCHD_LABEL = "io.t3reins.agent";
var SYSTEMD_UNIT_NAME = "t3-reins.service";
var WINDOWS_TASK_NAME = "T3ReinsAgent";
function xmlEscape(raw) {
  return raw.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function systemdQuote(raw) {
  if (/^[a-zA-Z0-9_./:=+-]+$/.test(raw)) return raw;
  return `"${raw.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}
function psSingleQuote(raw) {
  return `'${raw.replace(/'/g, "''")}'`;
}
function buildWindowsRunnerPs1(options, pidFilePath, stopFlagPath) {
  const argsList = buildProgramArgs(options).slice(1).map(psSingleQuote).join(", ");
  return `$ErrorActionPreference = 'Continue'
$env:HOME = ${psSingleQuote(options.homeDir)}
$env:USERPROFILE = ${psSingleQuote(options.homeDir)}
$env:PATH = ${psSingleQuote(options.pathEnv)}
$nodePath = ${psSingleQuote(options.nodePath)}
$workDir = ${psSingleQuote(options.workingDirectory)}
$logOut = ${psSingleQuote(options.logOutPath)}
$logErr = ${psSingleQuote(options.logErrPath)}
$pidFile = ${psSingleQuote(pidFilePath)}
$stopFlag = ${psSingleQuote(stopFlagPath)}
$nodeArgs = @(${argsList})

Set-Location -LiteralPath $workDir
while (-not (Test-Path -LiteralPath $stopFlag)) {
  $proc = Start-Process -FilePath $nodePath -ArgumentList $nodeArgs -WorkingDirectory $workDir -RedirectStandardOutput $logOut -RedirectStandardError $logErr -WindowStyle Hidden -PassThru
  if ($proc) {
    Set-Content -LiteralPath $pidFile -Value $proc.Id -Encoding ASCII
    try {
      Wait-Process -Id $proc.Id -ErrorAction SilentlyContinue
    } catch {}
    Remove-Item -LiteralPath $pidFile -ErrorAction SilentlyContinue
  }
  if (Test-Path -LiteralPath $stopFlag) { break }
  Start-Sleep -Seconds 3
}
`;
}
function buildWindowsHiddenVbs(ps1Path) {
  const escaped = ps1Path.replace(/"/g, '""');
  return `CreateObject("WScript.Shell").Run "powershell.exe -NoProfile -NonInteractive -ExecutionPolicy Bypass -File """ & "${escaped}" & """", 0, False\r
`;
}
function buildWindowsCliCmd(nodePath, binSourcePath) {
  return `@echo off\r
"${nodePath}" --no-warnings "${binSourcePath}" %*\r
`;
}
function isPidAlive(pid) {
  if (!Number.isFinite(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    const code = err?.code;
    return code === "EPERM";
  }
}
function buildProgramArgs(options) {
  const args = [options.nodePath, "--no-warnings"];
  if (options.cliPath.endsWith(".ts")) {
    args.push("--experimental-strip-types");
  }
  args.push(
    options.cliPath,
    "start",
    "--no-open",
    "--port",
    String(options.port),
    "--host",
    options.host,
    "--data-dir",
    options.dataDir
  );
  if (options.t3Origin?.trim()) {
    args.push("--t3-origin", options.t3Origin.trim());
  }
  if (options.t3Home?.trim()) {
    args.push("--t3-home", options.t3Home.trim());
  }
  return args;
}
function buildLaunchdPlist(options) {
  const label = options.label ?? LAUNCHD_LABEL;
  const programArgs = buildProgramArgs(options).map((a) => `    <string>${xmlEscape(a)}</string>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>${xmlEscape(label)}</string>
  <key>ProgramArguments</key>
  <array>
${programArgs}
  </array>
  <key>WorkingDirectory</key>
  <string>${xmlEscape(options.workingDirectory)}</string>
  <key>RunAtLoad</key>
  <true/>
  <key>KeepAlive</key>
  <true/>
  <key>StandardOutPath</key>
  <string>${xmlEscape(options.logOutPath)}</string>
  <key>StandardErrorPath</key>
  <string>${xmlEscape(options.logErrPath)}</string>
  <key>EnvironmentVariables</key>
  <dict>
    <key>HOME</key>
    <string>${xmlEscape(options.homeDir)}</string>
    <key>PATH</key>
    <string>${xmlEscape(options.pathEnv)}</string>
  </dict>
</dict>
</plist>
`;
}
function buildSystemdUnit(options) {
  const execStart = buildProgramArgs(options).map(systemdQuote).join(" ");
  return `[Unit]
Description=T3 Reins SuperAgent Control Plane & Gateway
After=network-online.target

[Service]
Type=simple
WorkingDirectory=${options.workingDirectory}
ExecStart=${execStart}
Restart=always
RestartSec=3
StandardOutput=append:${options.logOutPath}
StandardError=append:${options.logErrPath}
Environment=HOME=${systemdQuote(options.homeDir)}
Environment=PATH=${systemdQuote(options.pathEnv)}

[Install]
WantedBy=default.target
`;
}
function readTailLines(filePath, maxLines) {
  if (!NodeFS4.existsSync(filePath)) return "";
  try {
    const text = NodeFS4.readFileSync(filePath, "utf8");
    const lines = text.split(/\r?\n/);
    if (lines.length <= maxLines) return text.trim();
    return lines.slice(-maxLines).join("\n").trim();
  } catch {
    return "";
  }
}
function execSafe(cmd, args) {
  try {
    const res = NodeChildProcess2.spawnSync(cmd, args, {
      encoding: "utf8",
      timeout: 1e4
    });
    return {
      ok: res.status === 0,
      stdout: res.stdout ?? "",
      stderr: res.stderr ?? ""
    };
  } catch (err) {
    return {
      ok: false,
      stdout: "",
      stderr: err instanceof Error ? err.message : String(err)
    };
  }
}
function resolveRealNodeBinary() {
  try {
    return NodeFS4.realpathSync(process.execPath);
  } catch {
    return process.execPath;
  }
}
function buildMergedPath(nodeBin) {
  const defaults = process.platform === "win32" ? [NodePath5.dirname(nodeBin)] : [
    NodePath5.dirname(nodeBin),
    "/opt/homebrew/bin",
    "/opt/homebrew/sbin",
    "/usr/local/bin",
    "/usr/bin",
    "/bin",
    "/usr/sbin",
    "/sbin"
  ];
  const parts = new Set(defaults);
  for (const p of (process.env.PATH ?? "").split(NodePath5.delimiter)) {
    if (p.trim()) parts.add(p.trim());
  }
  return Array.from(parts).join(NodePath5.delimiter);
}
var DaemonServiceManager = class {
  projectRoot;
  dataDir;
  defaultPort;
  defaultHost;
  homeDir;
  constructor(options) {
    this.projectRoot = NodePath5.resolve(options.projectRoot);
    this.dataDir = NodePath5.resolve(options.dataDir);
    this.defaultPort = options.defaultPort;
    this.defaultHost = options.defaultHost;
    this.homeDir = NodeOS2.homedir();
  }
  getManagerType() {
    if (process.platform === "darwin") return "launchd";
    if (process.platform === "linux") return "systemd";
    if (process.platform === "win32") return "schtasks";
    return "unsupported";
  }
  getWindowsServicePaths() {
    const dir = NodePath5.join(this.dataDir, "service");
    return {
      dir,
      ps1Path: NodePath5.join(dir, "runner.ps1"),
      vbsPath: NodePath5.join(dir, "launch-hidden.vbs"),
      pidPath: NodePath5.join(dir, "daemon.pid"),
      stopFlagPath: NodePath5.join(dir, "stop.flag")
    };
  }
  readRecordedPid() {
    const { pidPath } = this.getWindowsServicePaths();
    if (!NodeFS4.existsSync(pidPath)) return null;
    try {
      const parsed = Number(NodeFS4.readFileSync(pidPath, "utf8").trim());
      return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
    } catch {
      return null;
    }
  }
  getUnitPath() {
    const mgr = this.getManagerType();
    if (mgr === "launchd") {
      return NodePath5.join(this.homeDir, "Library", "LaunchAgents", `${LAUNCHD_LABEL}.plist`);
    }
    if (mgr === "systemd") {
      return NodePath5.join(this.homeDir, ".config", "systemd", "user", SYSTEMD_UNIT_NAME);
    }
    if (mgr === "schtasks") {
      return this.getWindowsServicePaths().vbsPath;
    }
    return null;
  }
  getGlobalCliPath() {
    return NodePath5.join(
      this.homeDir,
      ".local",
      "bin",
      process.platform === "win32" ? "t3-reins.cmd" : "t3-reins"
    );
  }
  getLogPaths() {
    const logsDir = NodePath5.join(this.dataDir, "logs");
    return {
      out: NodePath5.join(logsDir, "stdout.log"),
      err: NodePath5.join(logsDir, "stderr.log")
    };
  }
  launchdDomain() {
    const uid = typeof process.getuid === "function" ? process.getuid() : 501;
    return `gui/${uid}`;
  }
  getStatus() {
    const manager = this.getManagerType();
    const unitPath = this.getUnitPath();
    const logs = this.getLogPaths();
    const cliPath = this.getGlobalCliPath();
    const cliInstalled = NodeFS4.existsSync(cliPath);
    let installed = Boolean(unitPath && NodeFS4.existsSync(unitPath));
    let running = false;
    let pid = null;
    if (manager === "launchd") {
      const target = `${this.launchdDomain()}/${LAUNCHD_LABEL}`;
      const info = execSafe("launchctl", ["print", target]);
      if (info.ok) {
        const pidMatch = /\bpid\s*=\s*(\d+)/.exec(info.stdout);
        const stateMatch = /\bstate\s*=\s*(\w+)/.exec(info.stdout);
        if (pidMatch?.[1]) {
          pid = Number(pidMatch[1]);
          running = true;
        } else if (stateMatch?.[1] === "running") {
          running = true;
        }
      }
    } else if (manager === "systemd") {
      const info = execSafe("systemctl", [
        "--user",
        "show",
        SYSTEMD_UNIT_NAME,
        "--property=ActiveState,MainPID"
      ]);
      if (info.ok) {
        const activeMatch = /ActiveState=(\S+)/.exec(info.stdout);
        const pidMatch = /MainPID=(\d+)/.exec(info.stdout);
        const parsedPid = pidMatch?.[1] ? Number(pidMatch[1]) : 0;
        running = activeMatch?.[1] === "active" || parsedPid > 0;
        pid = parsedPid > 0 ? parsedPid : null;
      }
    } else if (manager === "schtasks") {
      const taskQuery = execSafe("schtasks", ["/Query", "/TN", WINDOWS_TASK_NAME]);
      installed = taskQuery.ok && Boolean(unitPath && NodeFS4.existsSync(unitPath));
      const recorded = this.readRecordedPid();
      if (recorded && isPidAlive(recorded)) {
        pid = recorded;
        running = true;
      }
    }
    const label = manager === "systemd" ? SYSTEMD_UNIT_NAME : manager === "schtasks" ? WINDOWS_TASK_NAME : LAUNCHD_LABEL;
    return {
      supported: manager !== "unsupported",
      platform: process.platform,
      manager,
      label,
      unitPath,
      installed,
      running,
      pid,
      port: this.defaultPort,
      host: this.defaultHost,
      dataDir: this.dataDir,
      logOutPath: logs.out,
      logErrPath: logs.err,
      cliInstalled,
      cliPath
    };
  }
  installGlobalCli() {
    const binSource = NodePath5.join(this.projectRoot, "bin", "t3-reins.mjs");
    if (!NodeFS4.existsSync(binSource)) return false;
    try {
      const target = this.getGlobalCliPath();
      const nodeBin = resolveRealNodeBinary();
      NodeFS4.mkdirSync(NodePath5.dirname(target), { recursive: true });
      if (process.platform === "win32") {
        NodeFS4.writeFileSync(target, buildWindowsCliCmd(nodeBin, binSource), "utf8");
        const bashShim = NodePath5.join(NodePath5.dirname(target), "t3-reins");
        const posixBin = binSource.replace(/\\/g, "/");
        const posixNode = nodeBin.replace(/\\/g, "/");
        NodeFS4.writeFileSync(
          bashShim,
          `#!/usr/bin/env sh
exec "${posixNode}" --no-warnings "${posixBin}" "$@"
`,
          "utf8"
        );
        return true;
      }
      NodeFS4.chmodSync(binSource, 493);
      try {
        NodeFS4.lstatSync(target);
        NodeFS4.unlinkSync(target);
      } catch {
      }
      const escapedNode = nodeBin.replace(/"/g, '\\"');
      const escapedBin = binSource.replace(/"/g, '\\"');
      NodeFS4.writeFileSync(
        target,
        `#!/usr/bin/env sh
exec "${escapedNode}" --no-warnings "${escapedBin}" "$@"
`,
        { encoding: "utf8", mode: 493 }
      );
      NodeFS4.chmodSync(target, 493);
      return true;
    } catch {
      return false;
    }
  }
  async install(options) {
    const manager = this.getManagerType();
    const unitPath = this.getUnitPath();
    if (manager === "unsupported" || !unitPath) {
      throw new Error(`\u5F53\u524D\u5E73\u53F0 (${process.platform}) \u6682\u4E0D\u652F\u6301\u81EA\u52A8\u5B89\u88C5\u540E\u53F0\u5E38\u9A7B\u670D\u52A1\u3002`);
    }
    const logs = this.getLogPaths();
    NodeFS4.mkdirSync(NodePath5.dirname(logs.out), { recursive: true, mode: 448 });
    NodeFS4.mkdirSync(NodePath5.dirname(unitPath), { recursive: true });
    this.installGlobalCli();
    const nodeBin = resolveRealNodeBinary();
    const distCli = NodePath5.join(this.projectRoot, "dist", "cli.mjs");
    const cliEntry = NodeFS4.existsSync(distCli) ? distCli : NodePath5.join(this.projectRoot, "src", "cli.ts");
    const buildOpts = {
      label: LAUNCHD_LABEL,
      nodePath: nodeBin,
      cliPath: cliEntry,
      workingDirectory: this.projectRoot,
      port: options?.port ?? this.defaultPort,
      host: options?.host ?? this.defaultHost,
      dataDir: this.dataDir,
      t3Origin: options?.t3Origin ?? null,
      t3Home: options?.t3Home ?? null,
      logOutPath: logs.out,
      logErrPath: logs.err,
      homeDir: this.homeDir,
      pathEnv: buildMergedPath(nodeBin)
    };
    if (manager === "launchd") {
      const plist = buildLaunchdPlist(buildOpts);
      NodeFS4.writeFileSync(unitPath, plist, "utf8");
      const domain = this.launchdDomain();
      const target = `${domain}/${LAUNCHD_LABEL}`;
      execSafe("launchctl", ["bootout", target]);
      let boot = { ok: false, stdout: "", stderr: "" };
      for (let attempt = 0; attempt < 8; attempt += 1) {
        if (attempt > 0) {
          await new Promise((r) => setTimeout(r, 200));
        }
        boot = execSafe("launchctl", ["bootstrap", domain, unitPath]);
        if (boot.ok) break;
      }
      if (!boot.ok) {
        const legacy = execSafe("launchctl", ["load", "-w", unitPath]);
        if (!legacy.ok) {
          throw new Error(`launchctl \u6CE8\u518C\u5931\u8D25: ${boot.stderr || legacy.stderr}`);
        }
      }
      execSafe("launchctl", ["kickstart", "-k", target]);
    } else if (manager === "systemd") {
      const unit = buildSystemdUnit(buildOpts);
      NodeFS4.writeFileSync(unitPath, unit, "utf8");
      const reload = execSafe("systemctl", ["--user", "daemon-reload"]);
      if (!reload.ok) {
        throw new Error(`systemctl --user daemon-reload \u5931\u8D25: ${reload.stderr}`);
      }
      const en = execSafe("systemctl", ["--user", "enable", "--now", SYSTEMD_UNIT_NAME]);
      if (!en.ok) {
        throw new Error(`systemctl --user enable --now \u5931\u8D25: ${en.stderr}`);
      }
    } else {
      const paths = this.getWindowsServicePaths();
      NodeFS4.mkdirSync(paths.dir, { recursive: true });
      try {
        if (NodeFS4.existsSync(paths.stopFlagPath)) NodeFS4.unlinkSync(paths.stopFlagPath);
      } catch {
      }
      const prevPid = this.readRecordedPid();
      if (prevPid && isPidAlive(prevPid)) {
        try {
          process.kill(prevPid, "SIGTERM");
        } catch {
        }
      }
      execSafe("schtasks", ["/End", "/TN", WINDOWS_TASK_NAME]);
      NodeFS4.writeFileSync(
        paths.ps1Path,
        buildWindowsRunnerPs1(buildOpts, paths.pidPath, paths.stopFlagPath),
        "utf8"
      );
      NodeFS4.writeFileSync(paths.vbsPath, buildWindowsHiddenVbs(paths.ps1Path), "utf8");
      const createRes = execSafe("schtasks", [
        "/Create",
        "/TN",
        WINDOWS_TASK_NAME,
        "/TR",
        `wscript.exe "${paths.vbsPath}"`,
        "/SC",
        "ONLOGON",
        "/RL",
        "LIMITED",
        "/F"
      ]);
      if (!createRes.ok) {
        throw new Error(`schtasks /Create \u5931\u8D25: ${createRes.stderr || createRes.stdout}`);
      }
      const runRes = execSafe("schtasks", ["/Run", "/TN", WINDOWS_TASK_NAME]);
      if (!runRes.ok) {
        throw new Error(`schtasks /Run \u5931\u8D25: ${runRes.stderr || runRes.stdout}`);
      }
      await new Promise((r) => setTimeout(r, 900));
    }
    await new Promise((r) => setTimeout(r, 450));
    return this.getStatus();
  }
  async uninstall() {
    const manager = this.getManagerType();
    const unitPath = this.getUnitPath();
    if (manager === "launchd") {
      execSafe("launchctl", ["bootout", `${this.launchdDomain()}/${LAUNCHD_LABEL}`]);
      if (unitPath && NodeFS4.existsSync(unitPath)) {
        execSafe("launchctl", ["unload", "-w", unitPath]);
      }
    } else if (manager === "systemd") {
      execSafe("systemctl", ["--user", "disable", "--now", SYSTEMD_UNIT_NAME]);
    } else if (manager === "schtasks") {
      const paths = this.getWindowsServicePaths();
      NodeFS4.mkdirSync(paths.dir, { recursive: true });
      NodeFS4.writeFileSync(paths.stopFlagPath, String(Date.now()), "utf8");
      const pid = this.readRecordedPid();
      if (pid && isPidAlive(pid)) {
        try {
          process.kill(pid, "SIGTERM");
        } catch {
        }
      }
      execSafe("schtasks", ["/End", "/TN", WINDOWS_TASK_NAME]);
      execSafe("schtasks", ["/Delete", "/TN", WINDOWS_TASK_NAME, "/F"]);
      for (const f of [paths.ps1Path, paths.vbsPath, paths.pidPath]) {
        try {
          if (NodeFS4.existsSync(f)) NodeFS4.unlinkSync(f);
        } catch {
        }
      }
    }
    if (unitPath && NodeFS4.existsSync(unitPath)) {
      NodeFS4.unlinkSync(unitPath);
    }
    if (manager === "systemd") {
      execSafe("systemctl", ["--user", "daemon-reload"]);
    }
    await new Promise((r) => setTimeout(r, 200));
    return this.getStatus();
  }
  async restart() {
    const manager = this.getManagerType();
    if (manager === "launchd") {
      const target = `${this.launchdDomain()}/${LAUNCHD_LABEL}`;
      const res = execSafe("launchctl", ["kickstart", "-k", target]);
      if (!res.ok) {
        throw new Error(`launchctl kickstart \u5931\u8D25: ${res.stderr}`);
      }
    } else if (manager === "systemd") {
      const res = execSafe("systemctl", ["--user", "restart", SYSTEMD_UNIT_NAME]);
      if (!res.ok) {
        throw new Error(`systemctl restart \u5931\u8D25: ${res.stderr}`);
      }
    } else if (manager === "schtasks") {
      const paths = this.getWindowsServicePaths();
      const pid = this.readRecordedPid();
      if (pid && isPidAlive(pid)) {
        try {
          process.kill(pid, "SIGTERM");
        } catch {
        }
      }
      if (!execSafe("schtasks", ["/Query", "/TN", WINDOWS_TASK_NAME]).ok) {
        throw new Error(`Windows \u8BA1\u5212\u4EFB\u52A1 ${WINDOWS_TASK_NAME} \u5C1A\u672A\u5B89\u88C5\uFF0C\u8BF7\u5148\u6267\u884C service install\u3002`);
      }
      try {
        if (NodeFS4.existsSync(paths.stopFlagPath)) NodeFS4.unlinkSync(paths.stopFlagPath);
      } catch {
      }
      if (!pid || !isPidAlive(pid)) {
        execSafe("schtasks", ["/Run", "/TN", WINDOWS_TASK_NAME]);
      }
      await new Promise((r) => setTimeout(r, 900));
    } else {
      throw new Error(`\u5F53\u524D\u5E73\u53F0 (${process.platform}) \u4E0D\u652F\u6301\u670D\u52A1\u91CD\u542F\u3002`);
    }
    await new Promise((r) => setTimeout(r, 450));
    return this.getStatus();
  }
  readRecentLogs(maxLines = 80) {
    const logs = this.getLogPaths();
    return {
      logOutPath: logs.out,
      logErrPath: logs.err,
      stdout: readTailLines(logs.out, maxLines),
      stderr: readTailLines(logs.err, maxLines)
    };
  }
};

// src/store.ts
import * as NodeCrypto7 from "node:crypto";
import * as NodeFS5 from "node:fs";
import * as NodePath6 from "node:path";
import * as NodeSqlite from "node:sqlite";
function parseJsonObject(raw) {
  try {
    const parsed = JSON.parse(raw);
    return parsed !== null && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}
function mapConnectionRow(row) {
  return {
    id: String(row.id),
    kind: String(row.kind),
    name: String(row.name),
    enabled: Number(row.enabled) === 1,
    projectId: typeof row.project_id === "string" ? row.project_id : null,
    providerInstanceId: typeof row.provider_instance_id === "string" ? row.provider_instance_id : null,
    model: typeof row.model === "string" ? row.model : null,
    config: parseJsonObject(String(row.config_json ?? "{}")),
    hasSecret: Number(row.has_secret) === 1,
    secretHash: String(row.secret_hash ?? ""),
    webhookUrl: String(row.webhook_url ?? ""),
    runsPerHour: Number(row.runs_per_hour ?? 20),
    createdAt: Number(row.created_at),
    updatedAt: Number(row.updated_at)
  };
}
function mapTriggerRow(row) {
  return {
    id: String(row.id),
    connectionId: String(row.connection_id),
    kind: String(row.kind),
    dedupKey: String(row.dedup_key),
    state: String(row.state),
    reason: typeof row.reason === "string" ? row.reason : null,
    threadId: typeof row.thread_id === "string" ? row.thread_id : null,
    runId: typeof row.run_id === "string" ? row.run_id : null,
    sourceRef: typeof row.source_ref === "string" ? row.source_ref : null,
    instruction: typeof row.instruction === "string" ? row.instruction : null,
    materials: typeof row.materials === "string" ? row.materials : null,
    createdAt: Number(row.created_at),
    updatedAt: Number(row.updated_at)
  };
}
function mapDeliveryRow(row) {
  return {
    id: String(row.id),
    connectionId: String(row.connection_id),
    triggerId: String(row.trigger_id),
    phase: String(row.phase),
    state: String(row.state),
    attempts: Number(row.attempts ?? 0),
    receipt: typeof row.receipt === "string" ? row.receipt : null,
    lastError: typeof row.last_error === "string" ? row.last_error : null,
    payloadJson: typeof row.payload_json === "string" ? row.payload_json : null,
    createdAt: Number(row.created_at),
    updatedAt: Number(row.updated_at)
  };
}
function openDatabase(dbPath) {
  if (dbPath !== ":memory:") {
    NodeFS5.mkdirSync(NodePath6.dirname(dbPath), { recursive: true, mode: 448 });
  }
  const db = new NodeSqlite.DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS openreins_kv (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS entry_connections (
      id TEXT PRIMARY KEY,
      kind TEXT NOT NULL,
      name TEXT NOT NULL,
      enabled INTEGER NOT NULL DEFAULT 0,
      project_id TEXT,
      provider_instance_id TEXT,
      model TEXT,
      config_json TEXT NOT NULL,
      has_secret INTEGER NOT NULL DEFAULT 0,
      secret_hash TEXT NOT NULL DEFAULT '',
      webhook_url TEXT NOT NULL DEFAULT '',
      runs_per_hour INTEGER NOT NULL DEFAULT 20,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS entry_triggers (
      id TEXT PRIMARY KEY,
      connection_id TEXT NOT NULL,
      kind TEXT NOT NULL,
      dedup_key TEXT NOT NULL,
      state TEXT NOT NULL,
      reason TEXT,
      thread_id TEXT,
      run_id TEXT,
      source_ref TEXT,
      instruction TEXT,
      materials TEXT,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      UNIQUE(connection_id, dedup_key)
    );
    CREATE INDEX IF NOT EXISTS idx_entry_triggers_conn_time
      ON entry_triggers(connection_id, created_at DESC);
    CREATE TABLE IF NOT EXISTS entry_deliveries (
      id TEXT PRIMARY KEY,
      connection_id TEXT NOT NULL,
      trigger_id TEXT NOT NULL,
      phase TEXT NOT NULL,
      state TEXT NOT NULL,
      attempts INTEGER NOT NULL DEFAULT 0,
      receipt TEXT,
      last_error TEXT,
      payload_json TEXT,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_entry_deliveries_conn_time
      ON entry_deliveries(connection_id, created_at DESC);
    CREATE TABLE IF NOT EXISTS feishu_sessions (
      kind TEXT NOT NULL,
      key TEXT NOT NULL,
      value_json TEXT NOT NULL,
      updated_at INTEGER NOT NULL,
      PRIMARY KEY (kind, key)
    );
    CREATE INDEX IF NOT EXISTS idx_feishu_sessions_kind_updated
      ON feishu_sessions(kind, updated_at DESC);
  `);
  return db;
}
var SecretsStore = class {
  filePath;
  cache;
  constructor(dataDir) {
    this.filePath = dataDir ? NodePath6.join(dataDir, "secrets.json") : null;
    this.cache = this.loadFromDisk();
  }
  loadFromDisk() {
    if (!this.filePath || !NodeFS5.existsSync(this.filePath)) {
      return {};
    }
    try {
      const raw = NodeFS5.readFileSync(this.filePath, "utf8");
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
      const out = {};
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v === "string") out[k] = v;
      }
      return out;
    } catch {
      return {};
    }
  }
  saveToDisk() {
    if (!this.filePath) return;
    NodeFS5.mkdirSync(NodePath6.dirname(this.filePath), { recursive: true, mode: 448 });
    const tmp = `${this.filePath}.${NodeCrypto7.randomUUID()}.tmp`;
    NodeFS5.writeFileSync(tmp, JSON.stringify(this.cache, null, 2), { encoding: "utf8", mode: 384 });
    NodeFS5.chmodSync(tmp, 384);
    NodeFS5.renameSync(tmp, this.filePath);
    try {
      NodeFS5.chmodSync(this.filePath, 384);
    } catch {
    }
  }
  get(key) {
    const val = this.cache[key];
    return typeof val === "string" && val.length > 0 ? val : null;
  }
  set(key, value) {
    this.cache[key] = value;
    this.saveToDisk();
  }
  remove(key) {
    if (key in this.cache) {
      delete this.cache[key];
      this.saveToDisk();
    }
  }
};
var ReinsStore = class {
  db;
  secrets;
  constructor(dbPath, secretsDir) {
    this.db = openDatabase(dbPath);
    this.secrets = new SecretsStore(secretsDir);
  }
  close() {
    try {
      this.db.close();
    } catch {
    }
  }
  getKv(key) {
    const row = this.db.prepare("SELECT value FROM openreins_kv WHERE key = ?").get(key);
    if (!row?.value) return null;
    try {
      return JSON.parse(row.value);
    } catch {
      return null;
    }
  }
  setKv(key, value) {
    this.db.prepare(
      "INSERT INTO openreins_kv (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at"
    ).run(key, JSON.stringify(value), Date.now());
  }
  deleteKv(key) {
    this.db.prepare("DELETE FROM openreins_kv WHERE key = ?").run(key);
  }
  listConnections() {
    const rows = this.db.prepare("SELECT * FROM entry_connections ORDER BY created_at DESC").all();
    return rows.map(mapConnectionRow);
  }
  getConnection(id) {
    const row = this.db.prepare("SELECT * FROM entry_connections WHERE id = ?").get(id);
    return row ? mapConnectionRow(row) : null;
  }
  insertConnection(conn) {
    this.db.prepare(
      `INSERT INTO entry_connections (
          id, kind, name, enabled, project_id, provider_instance_id, model,
          config_json, has_secret, secret_hash, webhook_url, runs_per_hour, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      conn.id,
      conn.kind,
      conn.name,
      conn.enabled ? 1 : 0,
      conn.projectId,
      conn.providerInstanceId,
      conn.model,
      JSON.stringify(conn.config),
      conn.hasSecret ? 1 : 0,
      conn.secretHash,
      conn.webhookUrl,
      conn.runsPerHour,
      conn.createdAt,
      conn.updatedAt
    );
  }
  updateConnection(conn) {
    this.db.prepare(
      `UPDATE entry_connections SET
          name = ?, enabled = ?, project_id = ?, provider_instance_id = ?, model = ?,
          config_json = ?, has_secret = ?, secret_hash = ?, webhook_url = ?,
          runs_per_hour = ?, updated_at = ?
        WHERE id = ?`
    ).run(
      conn.name,
      conn.enabled ? 1 : 0,
      conn.projectId,
      conn.providerInstanceId,
      conn.model,
      JSON.stringify(conn.config),
      conn.hasSecret ? 1 : 0,
      conn.secretHash,
      conn.webhookUrl,
      conn.runsPerHour,
      conn.updatedAt,
      conn.id
    );
  }
  deleteConnection(id) {
    this.db.prepare("DELETE FROM entry_deliveries WHERE connection_id = ?").run(id);
    this.db.prepare("DELETE FROM entry_triggers WHERE connection_id = ?").run(id);
    const res = this.db.prepare("DELETE FROM entry_connections WHERE id = ?").run(id);
    return Number(res.changes) > 0;
  }
  enqueueTrigger(input) {
    const existing = this.db.prepare("SELECT * FROM entry_triggers WHERE connection_id = ? AND dedup_key = ?").get(input.connectionId, input.dedupKey);
    if (existing) {
      return {
        trigger: mapTriggerRow(existing),
        added: false,
        rateLimited: false
      };
    }
    const now = Date.now();
    const oneHourAgo = now - 36e5;
    const countRow = this.db.prepare(
      "SELECT COUNT(*) AS cnt FROM entry_triggers WHERE connection_id = ? AND created_at >= ? AND state != 'refused'"
    ).get(input.connectionId, oneHourAgo);
    const count = Number(countRow?.cnt ?? 0);
    const rateLimited = input.runsPerHour > 0 && count >= input.runsPerHour;
    const state = rateLimited ? "refused" : input.state;
    const reason = rateLimited ? "hourly rate limit exceeded" : input.reason;
    this.db.prepare(
      `INSERT INTO entry_triggers (
          id, connection_id, kind, dedup_key, state, reason, thread_id, run_id,
          source_ref, instruction, materials, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      input.id,
      input.connectionId,
      input.kind,
      input.dedupKey,
      state,
      reason,
      input.threadId,
      input.runId,
      input.sourceRef,
      input.instruction,
      input.materials,
      now,
      now
    );
    return {
      trigger: {
        id: input.id,
        connectionId: input.connectionId,
        kind: input.kind,
        dedupKey: input.dedupKey,
        state,
        reason,
        threadId: input.threadId,
        runId: input.runId,
        sourceRef: input.sourceRef,
        instruction: input.instruction,
        materials: input.materials,
        createdAt: now,
        updatedAt: now
      },
      added: !rateLimited,
      rateLimited
    };
  }
  updateTriggerState(input) {
    this.db.prepare(
      `UPDATE entry_triggers SET
          state = ?,
          reason = COALESCE(?, reason),
          thread_id = COALESCE(?, thread_id),
          run_id = COALESCE(?, run_id),
          updated_at = ?
        WHERE id = ?`
    ).run(
      input.state,
      input.reason ?? null,
      input.threadId ?? null,
      input.runId ?? null,
      Date.now(),
      input.id
    );
  }
  recordDelivery(delivery) {
    this.db.prepare(
      `INSERT INTO entry_deliveries (
          id, connection_id, trigger_id, phase, state, attempts,
          receipt, last_error, payload_json, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          state = excluded.state,
          attempts = excluded.attempts,
          receipt = excluded.receipt,
          last_error = excluded.last_error,
          payload_json = excluded.payload_json,
          updated_at = excluded.updated_at`
    ).run(
      delivery.id,
      delivery.connectionId,
      delivery.triggerId,
      delivery.phase,
      delivery.state,
      delivery.attempts,
      delivery.receipt,
      delivery.lastError,
      delivery.payloadJson,
      delivery.createdAt,
      delivery.updatedAt
    );
  }
  getDelivery(connectionId, deliveryId) {
    const row = this.db.prepare("SELECT * FROM entry_deliveries WHERE connection_id = ? AND id = ?").get(connectionId, deliveryId);
    return row ? mapDeliveryRow(row) : null;
  }
  listTriggers(connectionId, limit = 30) {
    const rows = this.db.prepare("SELECT * FROM entry_triggers WHERE connection_id = ? ORDER BY created_at DESC LIMIT ?").all(connectionId, limit);
    return rows.map(mapTriggerRow);
  }
  listDeliveries(connectionId, limit = 30) {
    const rows = this.db.prepare(
      "SELECT * FROM entry_deliveries WHERE connection_id = ? ORDER BY created_at DESC LIMIT ?"
    ).all(connectionId, limit);
    return rows.map(mapDeliveryRow);
  }
  getFeishuState(kind, key) {
    const row = this.db.prepare("SELECT value_json FROM feishu_sessions WHERE kind = ? AND key = ?").get(kind, key);
    if (!row?.value_json) return null;
    try {
      return JSON.parse(row.value_json);
    } catch {
      return null;
    }
  }
  setFeishuState(kind, key, value) {
    this.db.prepare(
      `INSERT INTO feishu_sessions (kind, key, value_json, updated_at)
          VALUES (?, ?, ?, ?)
          ON CONFLICT(kind, key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at`
    ).run(kind, key, JSON.stringify(value), Date.now());
  }
  deleteFeishuState(kind, key) {
    this.db.prepare("DELETE FROM feishu_sessions WHERE kind = ? AND key = ?").run(kind, key);
  }
  listFeishuState(kind) {
    const rows = this.db.prepare(
      "SELECT key, value_json, updated_at FROM feishu_sessions WHERE kind = ? ORDER BY updated_at DESC"
    ).all(kind);
    const out = [];
    for (const row of rows) {
      try {
        out.push({
          key: row.key,
          value: JSON.parse(row.value_json),
          updatedAt: Number(row.updated_at)
        });
      } catch {
      }
    }
    return out;
  }
  pruneFeishuSeenMessages(maxAgeMs, maxEntries) {
    const cutoff = Date.now() - maxAgeMs;
    this.db.prepare("DELETE FROM feishu_sessions WHERE kind = 'seen_message' AND updated_at < ?").run(cutoff);
    const countRow = this.db.prepare("SELECT COUNT(*) AS cnt FROM feishu_sessions WHERE kind = 'seen_message'").get();
    const count = Number(countRow?.cnt ?? 0);
    if (count > maxEntries) {
      const trimCount = count - Math.floor(maxEntries * 0.75);
      this.db.prepare(
        `DELETE FROM feishu_sessions WHERE kind = 'seen_message' AND key IN (
            SELECT key FROM feishu_sessions WHERE kind = 'seen_message' ORDER BY updated_at ASC LIMIT ?
          )`
      ).run(trimCount);
    }
  }
};

// src/t3Client.ts
import * as NodeCrypto8 from "node:crypto";
import * as NodeFS6 from "node:fs";
import * as NodeOS3 from "node:os";
import * as NodePath7 from "node:path";
var T3_ORIGIN_KV = "t3_origin";
var T3_ACCESS_TOKEN_SECRET = "t3_access_token";
var ORCHESTRATION_PROTOCOL_VERSION = "2";
var ACTIVE_RUN_STATUSES = /* @__PURE__ */ new Set(["preparing", "starting", "running", "waiting"]);
var DEFAULT_RPC_TIMEOUT_MS = 25e3;
function normalizeHarnessAlias2(raw) {
  const val = (raw ?? "").trim().toLowerCase();
  if (!val) return "";
  if (val === "ag" || val === "agy" || val === "antigravity") return "antigravity";
  if (val === "claude" || val === "claude-code" || val === "cc" || val === "claudeagent") {
    return "claudeAgent";
  }
  if (val === "codex" || val === "cx") return "codex";
  if (val === "opencode" || val === "oc") return "opencode";
  if (val === "dsh" || val === "deepseek") return "dsh";
  if (val === "cb" || val === "codebuddy" || val === "workbuddy") return "codebuddy";
  if (val === "trae") return "trae";
  if (val === "qoder") return "qoder";
  return val;
}
function makeCommandId() {
  return `cmd_tr_${NodeCrypto8.randomUUID().replace(/-/g, "")}`;
}
function makeMessageId() {
  return `msg_tr_${NodeCrypto8.randomUUID().replace(/-/g, "")}`;
}
function makeThreadId() {
  return `thr_tr_${NodeCrypto8.randomUUID().replace(/-/g, "").slice(0, 20)}`;
}
function makeProjectId() {
  return `prj_tr_${NodeCrypto8.randomUUID().replace(/-/g, "").slice(0, 20)}`;
}
function defaultT3HomeDir() {
  const env = process.env.T3_HOME?.trim();
  if (env) return NodePath7.resolve(env);
  return NodePath7.join(NodeOS3.homedir(), ".t3", "userdata");
}
function isPidAlive2(pid) {
  if (!pid || !Number.isFinite(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}
function extractPairingInput(rawInput) {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    throw new Error("\u8BF7\u63D0\u4F9B T3 Code \u914D\u5BF9\u94FE\u63A5\uFF08Pairing URL\uFF09\u6216\u914D\u5BF9 Token\u3002");
  }
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    const parsed = new URL(trimmed);
    const hashParams = new URLSearchParams(parsed.hash.replace(/^#/, ""));
    const token = hashParams.get("token") ?? parsed.searchParams.get("token") ?? parsed.searchParams.get("pairingToken") ?? "";
    if (!token.trim()) {
      throw new Error("\u914D\u5BF9\u94FE\u63A5\u4E2D\u672A\u627E\u5230 token \u53C2\u6570\uFF0C\u8BF7\u4ECE T3 Code \u91CD\u65B0\u590D\u5236\u5B8C\u6574\u914D\u5BF9\u94FE\u63A5\u3002");
    }
    return {
      origin: parsed.origin,
      token: token.trim()
    };
  }
  return { origin: null, token: trimmed };
}
function extractRpcFailureMessage(exit) {
  if (!exit || typeof exit !== "object") return "RPC request failed";
  const rec = exit;
  if (typeof rec.message === "string" && rec.message.trim()) return rec.message;
  const cause = rec.cause;
  if (Array.isArray(cause)) {
    for (const item of cause) {
      if (item && typeof item === "object") {
        const c = item;
        const err = c.error ?? c.defect ?? c;
        if (typeof err?.message === "string" && err.message.trim()) {
          return err.message;
        }
        if (typeof err?._tag === "string") {
          return `${err._tag}: ${JSON.stringify(err)}`;
        }
      }
    }
  }
  return `RPC failure: ${JSON.stringify(exit)}`;
}
var T3RpcClient = class {
  store;
  t3HomeDir;
  explicitOrigin;
  ws = null;
  connected = false;
  authenticated = false;
  authPolicy = null;
  lastError = null;
  discoveredRuntime = null;
  stopped = false;
  seq = 0;
  reconnectTimer = null;
  reconnectAttempts = 0;
  pingTimer = null;
  connectingPromise = null;
  pendingUnary = /* @__PURE__ */ new Map();
  activeStreams = /* @__PURE__ */ new Map();
  watchedThreads = /* @__PURE__ */ new Set();
  threadStreamIds = /* @__PURE__ */ new Map();
  shellStreamId = null;
  shellSnapshotLoaded = false;
  shellReadyWaiters = [];
  projectsMap = /* @__PURE__ */ new Map();
  threadsMap = /* @__PURE__ */ new Map();
  providersCache = [];
  domainListeners = /* @__PURE__ */ new Set();
  constructor(options) {
    this.store = options.store;
    this.t3HomeDir = options.t3HomeDir?.trim() ? NodePath7.resolve(options.t3HomeDir.trim()) : defaultT3HomeDir();
    this.explicitOrigin = options.explicitOrigin?.trim() ? options.explicitOrigin.trim().replace(/\/+$/, "") : null;
  }
  getConfiguredOrigin() {
    if (this.explicitOrigin) return this.explicitOrigin;
    const stored = this.store.getKv(T3_ORIGIN_KV);
    return stored && stored.trim() ? stored.trim().replace(/\/+$/, "") : null;
  }
  setConfiguredOrigin(origin) {
    const cleaned = origin?.trim() ? origin.trim().replace(/\/+$/, "") : null;
    this.explicitOrigin = cleaned;
    if (cleaned) {
      this.store.setKv(T3_ORIGIN_KV, cleaned);
    } else {
      this.store.deleteKv(T3_ORIGIN_KV);
    }
  }
  getStoredAccessToken() {
    return this.store.secrets.get(T3_ACCESS_TOKEN_SECRET);
  }
  readLocalRuntimeFile() {
    const runtimeFile = NodePath7.join(this.t3HomeDir, "server-runtime.json");
    if (!NodeFS6.existsSync(runtimeFile)) {
      this.discoveredRuntime = null;
      return null;
    }
    try {
      const parsed = JSON.parse(NodeFS6.readFileSync(runtimeFile, "utf8"));
      if (parsed.pid && !isPidAlive2(parsed.pid)) {
        this.discoveredRuntime = null;
        return null;
      }
      this.discoveredRuntime = parsed;
      return parsed;
    } catch {
      this.discoveredRuntime = null;
      return null;
    }
  }
  getEffectiveOrigin() {
    const configured = this.getConfiguredOrigin();
    if (configured) return configured;
    const runtime = this.readLocalRuntimeFile();
    if (runtime?.origin) return runtime.origin.replace(/\/+$/, "");
    if (runtime?.host && runtime?.port) {
      const host = runtime.host === "0.0.0.0" ? "127.0.0.1" : runtime.host;
      return `http://${host}:${runtime.port}`;
    }
    return null;
  }
  async checkHttpSession(origin, token) {
    try {
      const headers = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      const res = await fetch(`${origin}/api/auth/session`, {
        headers,
        signal: AbortSignal.timeout(3e3)
      });
      if (!res.ok) {
        return {
          reachable: true,
          authenticated: false,
          authPolicy: null,
          error: `HTTP ${res.status}`
        };
      }
      const data = await res.json();
      return {
        reachable: true,
        authenticated: Boolean(data.authenticated),
        authPolicy: data.auth?.policy ?? null
      };
    } catch (err) {
      return {
        reachable: false,
        authenticated: false,
        authPolicy: null,
        error: err instanceof Error ? err.message : String(err)
      };
    }
  }
  async getDiscoveryStatus() {
    const runtime = this.readLocalRuntimeFile();
    const configuredOrigin = this.getConfiguredOrigin();
    const discoveredOrigin = runtime?.origin ? runtime.origin.replace(/\/+$/, "") : runtime?.host && runtime?.port ? `http://${runtime.host === "0.0.0.0" ? "127.0.0.1" : runtime.host}:${runtime.port}` : null;
    const effectiveOrigin = configuredOrigin ?? discoveredOrigin;
    const token = this.getStoredAccessToken();
    let authenticated = this.authenticated;
    let authPolicy = this.authPolicy;
    if (effectiveOrigin && !this.connected) {
      const probe = await this.checkHttpSession(effectiveOrigin, token);
      authenticated = probe.authenticated;
      authPolicy = probe.authPolicy;
    }
    return {
      configuredOrigin,
      discoveredOrigin,
      effectiveOrigin,
      serverVersion: runtime?.serverVersion ?? null,
      pid: runtime?.pid ?? null,
      connected: this.connected,
      authenticated,
      paired: token !== null || authenticated,
      authPolicy,
      lastError: this.lastError,
      projectCount: this.projectsMap.size,
      providerCount: this.providersCache.length
    };
  }
  async pair(rawInput, overrideOrigin) {
    const { origin: parsedOrigin, token } = extractPairingInput(rawInput);
    const targetOrigin = overrideOrigin?.trim()?.replace(/\/+$/, "") || parsedOrigin || this.getEffectiveOrigin();
    if (!targetOrigin) {
      throw new Error(
        "\u672A\u53D1\u73B0\u6B63\u5728\u8FD0\u884C\u7684\u672C\u5730 T3 Code \u670D\u52A1\uFF0C\u4E14\u914D\u5BF9\u53C2\u6570\u4E2D\u4E0D\u542B\u670D\u52A1\u5730\u5740\u3002\u8BF7\u5148\u6253\u5F00 T3 Code \u684C\u9762\u7AEF\u6216\u624B\u52A8\u586B\u5199\u670D\u52A1 Origin\u3002"
      );
    }
    if (parsedOrigin && !this.explicitOrigin) {
      this.setConfiguredOrigin(targetOrigin);
    } else if (overrideOrigin?.trim()) {
      this.setConfiguredOrigin(targetOrigin);
    }
    const body = new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:token-exchange",
      subject_token: token,
      subject_token_type: "urn:t3:params:oauth:token-type:environment-bootstrap",
      requested_token_type: "urn:ietf:params:oauth:token-type:access_token",
      client_label: "t3-reins",
      client_device_type: "bot"
    });
    const tokenRes = await fetch(`${targetOrigin}/oauth/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Origin: targetOrigin
      },
      body: body.toString(),
      signal: AbortSignal.timeout(8e3)
    });
    if (tokenRes.ok) {
      const json = await tokenRes.json();
      if (!json.access_token) {
        throw new Error("T3 Code \u8FD4\u56DE\u6210\u529F\u4F46\u7F3A\u5C11 access_token\u3002");
      }
      this.store.secrets.set(T3_ACCESS_TOKEN_SECRET, json.access_token);
    } else {
      const directCheck = await this.checkHttpSession(targetOrigin, token);
      if (directCheck.authenticated) {
        this.store.secrets.set(T3_ACCESS_TOKEN_SECRET, token);
      } else {
        const errBody = await tokenRes.text().catch(() => "");
        throw new Error(
          `\u914D\u5BF9\u5931\u8D25 (HTTP ${tokenRes.status}): ${errBody || "\u914D\u5BF9\u94FE\u63A5\u5DF2\u8FC7\u671F\u6216\u5DF2\u88AB\u4F7F\u7528\uFF0C\u8BF7\u5728 T3 Code \u91CD\u65B0\u751F\u6210\u3002"}`
        );
      }
    }
    this.lastError = null;
    await this.reconnectNow();
    return await this.getDiscoveryStatus();
  }
  async disconnect() {
    this.store.secrets.remove(T3_ACCESS_TOKEN_SECRET);
    this.authenticated = false;
    this.closeSocket();
  }
  async createMobilePairingLink(publicBaseUrl, label) {
    const origin = this.getEffectiveOrigin();
    if (!origin) {
      throw new Error("\u672A\u8FDE\u63A5\u5230\u672C\u5730 T3 Code \u670D\u52A1\uFF0C\u65E0\u6CD5\u7B7E\u53D1\u624B\u673A\u7AEF\u914D\u5BF9\u94FE\u63A5\u3002");
    }
    const token = this.getStoredAccessToken();
    const headers = {
      "Content-Type": "application/json",
      Origin: origin
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    const res = await fetch(`${origin}/api/auth/pairing-token`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        label: label?.trim() || "T3 Mobile App"
      }),
      signal: AbortSignal.timeout(8e3)
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`\u7B7E\u53D1\u624B\u673A\u914D\u5BF9\u94FE\u63A5\u5931\u8D25 (HTTP ${res.status}): ${errText || "\u8BF7\u786E\u8BA4\u5DF2\u5148\u5B8C\u6210\u684C\u9762\u7AEF\u914D\u5BF9\u3002"}`);
    }
    const data = await res.json();
    if (!data.credential) {
      throw new Error("T3 Code \u672A\u8FD4\u56DE pairing credential\u3002");
    }
    const cleanBase = publicBaseUrl.trim().replace(/\/+$/, "");
    const pairingUrl = `${cleanBase}/pair#token=${encodeURIComponent(data.credential)}`;
    const deepLinkUrl = `t3code://pair?pairingUrl=${encodeURIComponent(pairingUrl)}`;
    return {
      pairingUrl,
      deepLinkUrl,
      expiresAt: data.expiresAt ?? null,
      publicBaseUrl: cleanBase
    };
  }
  async start() {
    this.stopped = false;
    await this.connectOnce().catch((err) => {
      this.lastError = err instanceof Error ? err.message : String(err);
      this.scheduleReconnect();
    });
  }
  stop() {
    this.stopped = true;
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.closeSocket();
  }
  async reconnectNow() {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.closeSocket();
    await this.connectOnce();
  }
  closeSocket() {
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    if (this.ws) {
      try {
        this.ws.removeAllListeners();
        this.ws.close();
      } catch {
      }
      this.ws = null;
    }
    this.connected = false;
    this.shellStreamId = null;
    this.shellSnapshotLoaded = false;
    this.threadStreamIds.clear();
    this.activeStreams.clear();
    for (const [id, pending] of this.pendingUnary.entries()) {
      clearTimeout(pending.timer);
      pending.reject(new Error("WebSocket connection closed"));
      this.pendingUnary.delete(id);
    }
  }
  scheduleReconnect() {
    if (this.stopped || this.reconnectTimer) return;
    const delayMs = Math.min(1e3 * Math.pow(1.6, this.reconnectAttempts), 15e3);
    this.reconnectAttempts += 1;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      if (this.stopped) return;
      void this.connectOnce().catch((err) => {
        this.lastError = err instanceof Error ? err.message : String(err);
        this.scheduleReconnect();
      });
    }, delayMs);
    this.reconnectTimer.unref();
  }
  async connectOnce() {
    if (this.connectingPromise) return this.connectingPromise;
    this.connectingPromise = this.doConnect().finally(() => {
      this.connectingPromise = null;
    });
    return this.connectingPromise;
  }
  async doConnect() {
    const origin = this.getEffectiveOrigin();
    if (!origin) {
      this.lastError = "\u672A\u68C0\u6D4B\u5230\u672C\u5730 T3 Code \u670D\u52A1";
      return;
    }
    const token = this.getStoredAccessToken();
    const sessionCheck = await this.checkHttpSession(origin, token);
    this.authenticated = sessionCheck.authenticated;
    this.authPolicy = sessionCheck.authPolicy;
    if (!sessionCheck.reachable) {
      this.lastError = `\u65E0\u6CD5\u8FDE\u63A5\u5230 T3 Code (${origin}): ${sessionCheck.error ?? "unreachable"}`;
      this.scheduleReconnect();
      return;
    }
    if (!sessionCheck.authenticated) {
      this.lastError = token ? "\u5DF2\u4FDD\u5B58\u7684 T3 Code \u51ED\u636E\u5DF2\u5931\u6548\u6216\u88AB\u64A4\u9500\uFF0C\u8BF7\u91CD\u65B0\u914D\u5BF9\u3002" : "\u5DF2\u53D1\u73B0\u672C\u5730 T3 Code \u670D\u52A1\uFF0C\u7B49\u5F85\u8F93\u5165\u914D\u5BF9\u94FE\u63A5 (Pairing URL)\u3002";
      return;
    }
    const wsBase = origin.replace(/^http:/i, "ws:").replace(/^https:/i, "wss:");
    const wsUrl = `${wsBase}/ws?orchestrationProtocol=${ORCHESTRATION_PROTOCOL_VERSION}&clientSurface=web`;
    const headers = {
      Origin: origin
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    await new Promise((resolve7, reject) => {
      const ws = new wrapper_default(wsUrl, { headers });
      let settled = false;
      ws.once("open", () => {
        this.ws = ws;
        this.connected = true;
        this.reconnectAttempts = 0;
        this.lastError = null;
        settled = true;
        this.startShellSubscription();
        for (const threadId of this.watchedThreads) {
          this.ensureThreadSubscription(threadId);
        }
        void this.listProviders(false).catch(() => {
        });
        this.pingTimer = setInterval(() => {
          if (this.connected && this.ws?.readyState === wrapper_default.OPEN) {
            void this.rpcCall("server.probe", {}).catch(() => {
            });
          }
        }, 25e3);
        this.pingTimer.unref();
        resolve7();
      });
      ws.on("message", (data) => {
        this.handleIncomingFrame(typeof data === "string" ? data : data.toString("utf8"));
      });
      ws.on("close", (code, reason) => {
        const msg = `T3 WebSocket closed (${code}${reason ? `: ${reason.toString()}` : ""})`;
        if (!settled) {
          settled = true;
          this.lastError = msg;
          reject(new Error(msg));
        }
        if (this.ws === ws) {
          this.lastError = msg;
          this.closeSocket();
          this.scheduleReconnect();
        }
      });
      ws.on("error", (err) => {
        const msg = err instanceof Error ? err.message : String(err);
        this.lastError = msg;
        if (!settled) {
          settled = true;
          reject(err instanceof Error ? err : new Error(msg));
        }
      });
    });
  }
  sendRaw(frame) {
    if (!this.ws || this.ws.readyState !== wrapper_default.OPEN) {
      throw new Error("\u672A\u8FDE\u63A5\u5230 T3 Code WebSocket \u670D\u52A1\u3002");
    }
    this.ws.send(JSON.stringify(frame));
  }
  handleIncomingFrame(raw) {
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return;
    }
    const messages = Array.isArray(parsed) ? parsed : [parsed];
    for (const msg of messages) {
      if (!msg || typeof msg !== "object") continue;
      const env = msg;
      const tag = env._tag;
      if (tag === "Ping") {
        try {
          this.sendRaw({ _tag: "Pong" });
        } catch {
        }
        continue;
      }
      if (tag === "Chunk") {
        const requestId = String(env.requestId ?? "");
        const stream = this.activeStreams.get(requestId);
        if (stream && Array.isArray(env.values)) {
          for (const item of env.values) {
            try {
              stream.onItem(item);
            } catch {
            }
          }
          try {
            this.sendRaw({ _tag: "Ack", requestId });
          } catch {
          }
        }
        continue;
      }
      if (tag === "Exit") {
        const requestId = String(env.requestId ?? "");
        const exit = env.exit;
        const unary = this.pendingUnary.get(requestId);
        if (unary) {
          this.pendingUnary.delete(requestId);
          clearTimeout(unary.timer);
          if (exit?._tag === "Success") {
            unary.resolve(exit.value);
          } else {
            unary.reject(new Error(extractRpcFailureMessage(exit)));
          }
          continue;
        }
        const stream = this.activeStreams.get(requestId);
        if (stream) {
          this.activeStreams.delete(requestId);
          stream.onClose?.();
        }
        continue;
      }
    }
  }
  async rpcCall(tag, payload, timeoutMs = DEFAULT_RPC_TIMEOUT_MS) {
    if (!this.connected || !this.ws || this.ws.readyState !== wrapper_default.OPEN) {
      await this.connectOnce();
    }
    if (!this.connected || !this.ws || this.ws.readyState !== wrapper_default.OPEN) {
      throw new Error(this.lastError ?? "\u5C1A\u672A\u8FDE\u63A5\u5230 T3 Code\uFF0C\u8BF7\u5148\u5728\u63A7\u5236\u9762\u677F\u5B8C\u6210\u914D\u5BF9\u3002");
    }
    const id = String(++this.seq);
    return await new Promise((resolve7, reject) => {
      const timer = setTimeout(() => {
        this.pendingUnary.delete(id);
        reject(new Error(`RPC ${tag} timed out after ${timeoutMs}ms`));
      }, timeoutMs);
      this.pendingUnary.set(id, {
        resolve: resolve7,
        reject,
        timer
      });
      try {
        this.sendRaw({
          _tag: "Request",
          id,
          tag,
          payload,
          headers: []
        });
      } catch (err) {
        clearTimeout(timer);
        this.pendingUnary.delete(id);
        reject(err instanceof Error ? err : new Error(String(err)));
      }
    });
  }
  rpcStream(tag, payload, onItem, onClose) {
    const id = String(++this.seq);
    this.activeStreams.set(id, { tag, payload, onItem, onClose });
    this.sendRaw({
      _tag: "Request",
      id,
      tag,
      payload,
      headers: []
    });
    return id;
  }
  startShellSubscription() {
    if (!this.connected || this.shellStreamId) return;
    try {
      this.shellStreamId = this.rpcStream(
        "orchestration.subscribeShell",
        { omitIdleSubagents: true },
        (rawItem) => {
          const item = rawItem;
          const kind = item.kind;
          if (kind === "snapshot" && item.snapshot && typeof item.snapshot === "object") {
            const snap = item.snapshot;
            this.projectsMap.clear();
            for (const p of snap.projects ?? []) {
              const id = String(p.id ?? p.projectId ?? "");
              if (!id) continue;
              this.projectsMap.set(id, {
                projectId: id,
                title: String(p.title ?? id),
                workspaceRoot: String(p.workspaceRoot ?? ""),
                defaultModelSelection: p.defaultModelSelection ?? null
              });
            }
            this.threadsMap.clear();
            for (const t of snap.threads ?? []) {
              const id = String(t.id ?? "");
              if (!id) continue;
              this.threadsMap.set(id, {
                id,
                projectId: String(t.projectId ?? ""),
                title: String(t.title ?? ""),
                updatedAt: typeof t.updatedAt === "string" ? t.updatedAt : void 0
              });
            }
            this.shellSnapshotLoaded = true;
            const waiters = this.shellReadyWaiters.splice(0, this.shellReadyWaiters.length);
            for (const resolve7 of waiters) resolve7();
            return;
          }
          if (kind === "project.updated" && item.project && typeof item.project === "object") {
            const p = item.project;
            const id = String(p.id ?? p.projectId ?? "");
            if (id) {
              this.projectsMap.set(id, {
                projectId: id,
                title: String(p.title ?? id),
                workspaceRoot: String(p.workspaceRoot ?? ""),
                defaultModelSelection: p.defaultModelSelection ?? null
              });
            }
            return;
          }
          if (kind === "project.removed") {
            this.projectsMap.delete(String(item.projectId ?? ""));
            return;
          }
          if (kind === "thread.updated" && item.thread && typeof item.thread === "object") {
            const t = item.thread;
            const id = String(t.id ?? "");
            if (id) {
              if (item.location === "archive") {
                this.threadsMap.delete(id);
              } else {
                this.threadsMap.set(id, {
                  id,
                  projectId: String(t.projectId ?? ""),
                  title: String(t.title ?? ""),
                  updatedAt: typeof t.updatedAt === "string" ? t.updatedAt : void 0
                });
              }
            }
            return;
          }
          if (kind === "thread.removed") {
            this.threadsMap.delete(String(item.threadId ?? ""));
          }
        },
        () => {
          this.shellStreamId = null;
        }
      );
    } catch {
      this.shellStreamId = null;
    }
  }
  ensureThreadSubscription(threadId) {
    this.watchedThreads.add(threadId);
    if (!this.connected || this.threadStreamIds.has(threadId)) return;
    try {
      const id = this.rpcStream(
        "orchestration.subscribeThread",
        { threadId },
        (rawItem) => {
          const item = rawItem;
          if (item.kind === "event" && item.event && typeof item.event === "object") {
            const ev = item.event;
            if (ev.type) {
              const domainEvent = {
                type: ev.type,
                threadId: String(ev.threadId ?? threadId),
                payload: ev.payload ?? {}
              };
              for (const listener of this.domainListeners) {
                try {
                  listener(domainEvent);
                } catch {
                }
              }
            }
          }
        },
        () => {
          this.threadStreamIds.delete(threadId);
        }
      );
      this.threadStreamIds.set(threadId, id);
    } catch {
    }
  }
  async watchThread(threadId) {
    this.ensureThreadSubscription(threadId);
  }
  onDomainEvent(listener) {
    this.domainListeners.add(listener);
    return () => {
      this.domainListeners.delete(listener);
    };
  }
  async waitForShellReady(timeoutMs = 8e3) {
    if (!this.connected) {
      await this.connectOnce().catch(() => {
      });
    }
    if (!this.connected) {
      throw new Error(this.lastError ?? "\u5C1A\u672A\u8FDE\u63A5\u5230 T3 Code\uFF0C\u8BF7\u5148\u542F\u52A8 T3 Code \u5E76\u5B8C\u6210\u914D\u5BF9\u3002");
    }
    if (this.shellSnapshotLoaded) return;
    await new Promise((resolve7, reject) => {
      const onReady = () => {
        clearTimeout(timer);
        resolve7();
      };
      const timer = setTimeout(() => {
        this.shellReadyWaiters = this.shellReadyWaiters.filter((w) => w !== onReady);
        if (this.shellSnapshotLoaded) {
          resolve7();
        } else {
          reject(new Error(`\u7B49\u5F85 T3 Code \u521D\u59CB\u9879\u76EE\u5FEB\u7167\u8D85\u65F6 (${timeoutMs}ms)`));
        }
      }, timeoutMs);
      this.shellReadyWaiters.push(onReady);
    });
  }
  async listProjects() {
    if (!this.connected) {
      await this.connectOnce().catch(() => {
      });
    }
    if (!this.shellSnapshotLoaded && this.connected) {
      await this.waitForShellReady(3e3).catch(() => {
      });
    }
    return Array.from(this.projectsMap.values());
  }
  async createProject(input) {
    const title = input.title.trim();
    const workspaceRoot = input.workspaceRoot.trim();
    if (!title || !workspaceRoot) {
      throw new Error("Project title and workspaceRoot are required.");
    }
    const projectId = makeProjectId();
    const res = await this.rpcCall("projects.mutate", {
      type: "project.create",
      commandId: makeCommandId(),
      projectId,
      title,
      workspaceRoot
    });
    const createdId = String(res?.id ?? res?.projectId ?? projectId);
    const summary = {
      projectId: createdId,
      title: String(res?.title ?? title),
      workspaceRoot: String(res?.workspaceRoot ?? workspaceRoot),
      defaultModelSelection: res?.defaultModelSelection ?? null
    };
    this.projectsMap.set(createdId, summary);
    return summary;
  }
  async resolveProject(projectIdOrName) {
    const projects = await this.listProjects();
    if (projects.length === 0) {
      throw new Error("T3 Code \u4E2D\u8FD8\u6CA1\u6709\u9879\u76EE\uFF0C\u8BF7\u5148\u5728 T3 Code \u91CC\u6253\u5F00\u6216\u6DFB\u52A0\u4E00\u4E2A\u9879\u76EE\u3002");
    }
    const query = (projectIdOrName ?? "").trim();
    if (!query) return projects[0];
    const exact = projects.find((p) => p.projectId === query);
    if (exact) return exact;
    const lower = query.toLowerCase();
    const matched = projects.find(
      (p) => p.title.toLowerCase() === lower || p.workspaceRoot.toLowerCase() === lower || NodePath7.basename(p.workspaceRoot).toLowerCase() === lower || p.title.toLowerCase().includes(lower)
    );
    if (matched) return matched;
    throw new Error(`\u672A\u627E\u5230\u5339\u914D\u9879\u76EE "${query}"\u3002`);
  }
  async listProviders(refresh = false) {
    if (refresh) {
      const refreshed = await this.rpcCall(
        "server.refreshProviders",
        {}
      );
      if (Array.isArray(refreshed?.providers)) {
        this.providersCache = refreshed.providers;
        return this.providersCache;
      }
    }
    const cfg = await this.rpcCall("server.getConfig", {});
    this.providersCache = Array.isArray(cfg?.providers) ? cfg.providers : [];
    return this.providersCache;
  }
  async resolveModelSelection(input) {
    const providers = this.providersCache.length > 0 ? this.providersCache : await this.listProviders(false);
    const enabled = providers.filter((p) => p.enabled && p.installed);
    const pool = enabled.length > 0 ? enabled : providers.filter((p) => p.enabled);
    if (pool.length === 0) {
      throw new Error("T3 Code \u4E2D\u6CA1\u6709\u53EF\u7528\u7684\u5DF2\u542F\u7528 Provider\uFF08\u4F8B\u5982 Codex / Claude Code\uFF09\u3002");
    }
    const rawTarget = (input.requestedHarness ?? "").trim();
    const normalizedTarget = normalizeHarnessAlias2(rawTarget) || rawTarget.toLowerCase();
    const matchedProvider = normalizedTarget ? pool.find(
      (p) => p.instanceId.toLowerCase() === normalizedTarget || p.driver.toLowerCase() === normalizedTarget || p.driver.toLowerCase().includes(normalizedTarget) || (p.displayName ?? "").toLowerCase().includes(normalizedTarget)
    ) ?? pool.find((p) => p.status === "ready") ?? pool[0] : pool.find((p) => p.status === "ready") ?? pool[0];
    const requestedModel = (input.requestedModel ?? "").trim();
    const matchedModel = requestedModel.length > 0 ? matchedProvider.models.find(
      (m) => m.slug.toLowerCase() === requestedModel.toLowerCase() || m.name.toLowerCase() === requestedModel.toLowerCase()
    )?.slug ?? requestedModel : matchedProvider.models.find((m) => m.isDefault)?.slug ?? matchedProvider.models[0]?.slug ?? "default";
    const options = input.effort && input.effort.trim().length > 0 ? [{ id: "reasoningEffort", value: input.effort.trim() }] : void 0;
    return {
      instanceId: matchedProvider.instanceId,
      model: matchedModel,
      ...options ? { options } : {}
    };
  }
  async listThreads(projectId) {
    await this.listProjects();
    const all = Array.from(this.threadsMap.values());
    return projectId ? all.filter((t) => t.projectId === projectId) : all;
  }
  async getThreadProjection(threadId) {
    return await this.rpcCall("orchestration.getThreadProjection", {
      threadId
    });
  }
  async persistImageAttachments(threadId, messageId, rawAttachments) {
    if (!rawAttachments || rawAttachments.length === 0) return [];
    const imageItems = rawAttachments.filter((a) => a.isImage).map((a) => {
      const mime = a.mimeType.startsWith("image/") ? a.mimeType.toLowerCase() : "image/png";
      const b64 = Buffer.from(a.bytes).toString("base64");
      return {
        type: "image",
        name: a.name.slice(0, 255),
        mimeType: mime,
        sizeBytes: a.bytes.byteLength,
        dataUrl: `data:${mime};base64,${b64}`
      };
    });
    if (imageItems.length === 0) return [];
    try {
      const persisted = await this.rpcCall(
        "assets.persistChatAttachments",
        {
          threadId,
          messageId,
          attachments: imageItems
        }
      );
      return Array.isArray(persisted) ? persisted : [];
    } catch {
      return [];
    }
  }
  async startOrContinueThread(input) {
    const project = await this.resolveProject(input.projectId);
    const modelSelection = await this.resolveModelSelection({
      requestedHarness: input.requestedHarness,
      requestedModel: input.requestedModel,
      effort: input.effort
    });
    if (input.threadId) {
      const targetThreadId = input.threadId;
      const messageId2 = makeMessageId();
      const attachments2 = await this.persistImageAttachments(
        targetThreadId,
        messageId2,
        input.rawAttachments
      );
      this.ensureThreadSubscription(targetThreadId);
      const projection = await this.getThreadProjection(targetThreadId);
      const activeRun = projection.runs.filter((r) => ACTIVE_RUN_STATUSES.has(r.status)).sort((a, b) => b.ordinal - a.ordinal)[0];
      const mode = input.sendMode ?? "auto";
      const startsNewTurn = input.freshContext === true;
      let dispatchMode;
      if (!startsNewTurn && (mode === "steer" || mode === "restart" || mode === "auto") && activeRun) {
        dispatchMode = {
          type: mode === "restart" ? "restart_active" : "steer_active",
          targetRunId: activeRun.id
        };
      } else {
        dispatchMode = {
          type: mode === "queue" || startsNewTurn && activeRun ? "queue_after_active" : "start_immediately"
        };
      }
      await this.rpcCall("orchestration.dispatchCommand", {
        type: "message.dispatch",
        commandId: makeCommandId(),
        threadId: targetThreadId,
        messageId: messageId2,
        text: input.prompt,
        attachments: attachments2,
        modelSelection,
        ...input.freshContext ? { freshContext: true } : {},
        ...mode === "auto" ? { deliveryIntent: "auto" } : {},
        ...mode === "queue" ? { explicitQueue: true } : {},
        dispatchMode,
        createdBy: "user",
        creationSource: "server"
      });
      const updated = await this.getThreadProjection(targetThreadId).catch(() => projection);
      const latestRun2 = updated.runs.slice().sort((a, b) => b.ordinal - a.ordinal)[0];
      return {
        threadId: targetThreadId,
        runId: latestRun2?.id ?? null,
        projectId: project.projectId,
        workspaceRoot: project.workspaceRoot,
        providerInstanceId: modelSelection.instanceId,
        model: modelSelection.model
      };
    }
    const threadId = makeThreadId();
    const messageId = makeMessageId();
    const attachments = await this.persistImageAttachments(
      threadId,
      messageId,
      input.rawAttachments
    );
    this.ensureThreadSubscription(threadId);
    const title = input.title?.trim() || input.prompt.trim().slice(0, 60) || "OpenReins Task";
    const launchRes = await this.rpcCall("orchestration.launchThread", {
      commandId: makeCommandId(),
      threadId,
      projectId: project.projectId,
      title,
      generateTitle: !input.title,
      modelSelection,
      runtimeMode: input.runtimeMode ?? "full-access",
      interactionMode: input.interactionMode ?? "default",
      workspaceStrategy: { type: "root" },
      initialMessage: {
        messageId,
        text: input.prompt,
        attachments
      }
    });
    const latestRun = launchRes.projection?.runs?.slice().sort((a, b) => b.ordinal - a.ordinal)[0];
    return {
      threadId: launchRes.threadId || threadId,
      runId: latestRun?.id ?? null,
      projectId: project.projectId,
      workspaceRoot: project.workspaceRoot,
      providerInstanceId: modelSelection.instanceId,
      model: modelSelection.model
    };
  }
  async respondToRuntimeRequest(input) {
    await this.rpcCall("orchestration.dispatchCommand", {
      type: "runtime-request.respond",
      commandId: makeCommandId(),
      threadId: input.threadId,
      requestId: input.requestId,
      ...input.decision !== void 0 ? { decision: input.decision } : {},
      ...input.feedback !== void 0 ? { feedback: input.feedback } : {},
      ...input.answers !== void 0 ? { answers: input.answers } : {}
    });
  }
  async dismissUserInput(input) {
    await this.rpcCall("orchestration.dispatchCommand", {
      type: "thread.user-input.dismiss",
      commandId: makeCommandId(),
      threadId: input.threadId,
      requestId: input.requestId
    });
  }
  async interruptThread(threadId) {
    const projection = await this.getThreadProjection(threadId);
    const activeRun = projection.runs.filter((r) => ACTIVE_RUN_STATUSES.has(r.status)).sort((a, b) => b.ordinal - a.ordinal)[0];
    if (!activeRun) return;
    await this.rpcCall("orchestration.dispatchCommand", {
      type: "run.interrupt",
      commandId: makeCommandId(),
      threadId,
      runId: activeRun.id
    });
  }
  async forceStopThread(threadId) {
    await this.rpcCall("orchestration.forceStopThread", { threadId });
  }
};

// src/tui/app.ts
import * as NodeReadline from "node:readline";

// src/tui/i18n.ts
function detectDefaultTuiLocale(explicit) {
  if (explicit === "en" || explicit === "zh") return explicit;
  const envLang = `${process.env.LC_ALL ?? ""} ${process.env.LC_MESSAGES ?? ""} ${process.env.LANG ?? ""}`;
  return /zh/i.test(envLang) ? "zh" : "en";
}
var TUI_MESSAGES = {
  en: {
    appTitle: "T3 Reins \xB7 SuperAgent TUI",
    modeDaemon: "Daemon",
    modeEmbedded: "Embedded",
    tabs: ["1 Connect", "2 Tunnel & Auth", "3 Entry Points", "4 Daemon & Logs"],
    pills: {
      t3Connected: "T3: Connected",
      t3Pending: "T3: Unpaired",
      t3Missing: "T3: Missing",
      tunnelOn: "Tunnel: Live",
      tunnelOff: "Tunnel: Off",
      akOn: "Key: On",
      akOff: "Key: Off",
      svcOn: "Svc: Running",
      svcOff: "Svc: Stopped"
    },
    legendMain: "1-4 / Tab Switch \xB7 \u2191\u2193 / j k Select \xB7 Enter Run \xB7 l EN/\u4E2D\u6587 \xB7 r Refresh \xB7 q Quit",
    legendPrompt: "Type value (Enter submit \xB7 Esc cancel \xB7 Backspace delete \xB7 Ctrl+U clear)",
    legendOverlay: "\u2191\u2193 / PgUp PgDn Scroll \xB7 Esc / Enter Close",
    actionsHeading: "Actions",
    connect: {
      heading: "Local T3 Code Bridge (WS RPC v2)",
      origin: "Origin",
      version: "Server",
      status: "Status",
      connectedVal: "Connected & Paired",
      pendingVal: "Discovered (Needs Pairing)",
      missingVal: "Not Discovered",
      projectsLabel: "Workspaces",
      providersLabel: "Harnesses",
      noProjects: "No synced workspaces yet.",
      pairPromptTitle: "Paste T3 Code Pairing URL or Token",
      pairPromptPlaceholder: "http://127.0.0.1:3773/#token=...",
      originPromptTitle: "Enter T3 Code Origin URL",
      originPromptPlaceholder: "http://127.0.0.1:3773",
      pairedToast: "Paired with T3 Code",
      disconnectedToast: "Cleared pairing credentials",
      refreshedToast: "Status refreshed",
      actions: {
        pair: "Pair with T3 Code URL / Token",
        setOrigin: "Bind Custom T3 Origin",
        disconnect: "Clear Pairing Credentials",
        refresh: "Refresh Discovery"
      }
    },
    tunnel: {
      heading: "Remote Gateway & Access Key Gate",
      modeLabel: "Mode",
      statusLabel: "State",
      publicUrlLabel: "Public URL",
      suggestedLabel: "Suggested",
      cloudflaredLabel: "cloudflared",
      akLabel: "Access Key",
      latestKeyLabel: "New Key",
      latestMobileLabel: "Mobile Link",
      localOnly: "Localhost only",
      missingBin: "Not installed",
      akOnDesc: "Enabled (required on remote origins)",
      akOffDesc: "Disabled (open if tunnel is live!)",
      aiPromptTitle: "Cloudflare Tunnel AI Setup Prompt",
      namedHostPrompt: "Custom Hostname (e.g. t3-macbook-air.your-domain.com)",
      namedTokenPrompt: "Cloudflare Tunnel Token (eyJh...)",
      customAkPrompt: "Custom Access Key (min 8 chars)",
      mobileLabelPrompt: "Mobile Device Label",
      quickStartedToast: "Quick Tunnel launching...",
      namedStartedToast: "Named Tunnel saved & starting",
      stoppedToast: "Tunnel stopped",
      startedToast: "Tunnel starting...",
      cfReadyToast: "cloudflared ready",
      akGeneratedToast: "Generated & enabled Access Key",
      akSavedToast: "Saved custom Access Key",
      akToggledToast: "Updated Access Key gate",
      mobileCreatedToast: "Generated mobile pairing link",
      actions: {
        quickStart: "Launch Quick Tunnel (*.trycloudflare.com)",
        namedSetup: "Configure & Start Named Tunnel",
        toggleRunStart: "Start Tunnel",
        toggleRunStop: "Stop Tunnel",
        checkCloudflared: "Check / Install cloudflared",
        genAk: "Generate Random Access Key",
        customAk: "Set Custom Access Key",
        toggleAk: "Toggle Access Key Gate",
        mobilePair: "Generate Mobile Pairing Link",
        aiPrompt: "View Cloudflare AI Setup Prompt"
      }
    },
    entries: {
      heading: "SuperAgent Multi-Channel Entry Points",
      countPrefix: "Configured",
      emptyHint: "No entry points yet. Use an action below to add Feishu, Webhook, Telegram, or Slack.",
      selectedMarker: "*",
      noSelectionToast: "Select or create an entry point first",
      simTitle: "Entry Simulation Output",
      inspectTitle: "Entry Triggers & Deliveries",
      createdSecretTitle: "Entry Point Created (Save Secret Once)",
      rotatedSecretTitle: "Rotated Entry Secret",
      newNamePrompt: "Entry Display Name",
      feishuAppIdPrompt: "Feishu App ID (cli_...)",
      feishuSecretPrompt: "Feishu App Secret",
      tgTokenPrompt: "Telegram Bot Token",
      slackTokenPrompt: "Slack Bot Token (xoxb-...)",
      slackSigningPrompt: "Slack Signing Secret",
      simTextPrompt: "Message to simulate",
      createdToast: "Created entry point",
      toggledToast: "Updated entry state",
      deletedToast: "Deleted entry point",
      rotatedToast: "Rotated entry secret",
      actions: {
        newFeishu: "+ New Feishu / Lark Bot",
        newWebhook: "+ New Generic Webhook (CI / Alerts)",
        newTelegram: "+ New Telegram Bot",
        newSlack: "+ New Slack App",
        toggleSelected: "Start / Stop Selected Entry",
        simulateSelected: "Simulate Routing (/reins help)",
        inspectSelected: "Inspect Triggers & Deliveries",
        rotateSelected: "Rotate Bearer Secret",
        deleteSelected: "Delete Selected Entry"
      }
    },
    doctor: {
      heading: "System Health & Cross-OS Service",
      gatewayLabel: "Gateway",
      rpcLabel: "T3 RPC",
      tunnelLabel: "Tunnel",
      serviceLabel: "Service",
      cliLabel: "Global CLI",
      logsHeading: "Recent Daemon Logs",
      logsEmpty: "(No daemon logs yet)",
      installedToast: "Installed & started background daemon",
      restartedToast: "Daemon restart requested",
      uninstalledToast: "Stopped & uninstalled daemon",
      logsRefreshedToast: "Logs refreshed",
      actions: {
        install: "Install & Enable Auto-Start Service",
        restart: "Restart Background Service",
        refreshLogs: "Refresh Logs",
        uninstall: "Uninstall Background Service"
      }
    },
    cancelledToast: "Cancelled",
    errorPrefix: "Error: "
  },
  zh: {
    appTitle: "T3 Reins \xB7 SuperAgent \u7EC8\u7AEF\u63A7\u5236\u53F0",
    modeDaemon: "\u540E\u53F0\u5E38\u9A7B",
    modeEmbedded: "\u5185\u5D4C\u6A21\u5F0F",
    tabs: ["1 \u8FDE\u63A5 T3", "2 \u96A7\u9053\u4E0E\u5BC6\u94A5", "3 \u591A\u6E20\u9053\u5165\u53E3", "4 \u5B88\u62A4\u4E0E\u65E5\u5FD7"],
    pills: {
      t3Connected: "T3: \u5DF2\u8FDE\u63A5",
      t3Pending: "T3: \u5F85\u914D\u5BF9",
      t3Missing: "T3: \u672A\u53D1\u73B0",
      tunnelOn: "\u96A7\u9053: \u5728\u7EBF",
      tunnelOff: "\u96A7\u9053: \u5173\u95ED",
      akOn: "\u5BC6\u94A5: \u5DF2\u542F",
      akOff: "\u5BC6\u94A5: \u672A\u542F",
      svcOn: "\u5E38\u9A7B: \u8FD0\u884C\u4E2D",
      svcOff: "\u5E38\u9A7B: \u672A\u8FD0\u884C"
    },
    legendMain: "1-4 / Tab \u5207\u6362\u9875\u7B7E \xB7 \u2191\u2193 / j k \u9009\u62E9 \xB7 Enter \u6267\u884C \xB7 l EN/\u4E2D\u6587 \xB7 r \u5237\u65B0 \xB7 q \u9000\u51FA",
    legendPrompt: "\u8BF7\u8F93\u5165\u5185\u5BB9 (Enter \u63D0\u4EA4 \xB7 Esc \u53D6\u6D88 \xB7 Backspace \u9000\u683C \xB7 Ctrl+U \u6E05\u7A7A)",
    legendOverlay: "\u2191\u2193 / PgUp PgDn \u6EDA\u52A8 \xB7 Esc / Enter \u5173\u95ED\u5F39\u7A97",
    actionsHeading: "\u53EF\u6267\u884C\u64CD\u4F5C",
    connect: {
      heading: "\u672C\u5730 T3 Code \u6865\u63A5\u72B6\u6001 (WS RPC v2)",
      origin: "\u76EE\u6807\u5730\u5740",
      version: "\u670D\u52A1\u7248\u672C",
      status: "\u8FDE\u63A5\u72B6\u6001",
      connectedVal: "\u5DF2\u8FDE\u63A5\u5E76\u5B8C\u6210\u914D\u5BF9",
      pendingVal: "\u5DF2\u63A2\u6D4B\u5230\uFF08\u7B49\u5F85\u914D\u5BF9\uFF09",
      missingVal: "\u6682\u672A\u53D1\u73B0\u672C\u5730 T3 Code",
      projectsLabel: "\u5DE5\u4F5C\u533A\u9879\u76EE",
      providersLabel: "\u53EF\u7528\u5F15\u64CE",
      noProjects: "\u6682\u65E0\u540C\u6B65\u9879\u76EE\u3002",
      pairPromptTitle: "\u7C98\u8D34 T3 Code \u4E00\u6B21\u6027\u914D\u5BF9\u94FE\u63A5\u6216 Token",
      pairPromptPlaceholder: "http://127.0.0.1:3773/#token=...",
      originPromptTitle: "\u8F93\u5165\u81EA\u5B9A\u4E49 T3 Code \u5730\u5740",
      originPromptPlaceholder: "http://127.0.0.1:3773",
      pairedToast: "\u5DF2\u5B8C\u6210\u4E0E T3 Code \u914D\u5BF9",
      disconnectedToast: "\u5DF2\u6E05\u9664\u914D\u5BF9\u51ED\u636E",
      refreshedToast: "\u72B6\u6001\u5DF2\u5237\u65B0",
      actions: {
        pair: "\u7C98\u8D34\u914D\u5BF9\u94FE\u63A5 / Token \u5B8C\u6210\u7ED1\u5B9A",
        setOrigin: "\u624B\u52A8\u6307\u5B9A T3 Code \u5730\u5740",
        disconnect: "\u6E05\u9664\u672C\u5730\u914D\u5BF9\u51ED\u636E",
        refresh: "\u91CD\u65B0\u63A2\u6D4B\u72B6\u6001"
      }
    },
    tunnel: {
      heading: "\u8FDC\u7A0B\u7A7F\u900F\u96A7\u9053 & Access Key \u5BC6\u94A5\u9501",
      modeLabel: "\u6A21\u5F0F",
      statusLabel: "\u72B6\u6001",
      publicUrlLabel: "\u516C\u7F51\u5165\u53E3",
      suggestedLabel: "\u63A8\u8350\u547D\u540D",
      cloudflaredLabel: "cloudflared",
      akLabel: "\u5BC6\u94A5\u9501",
      latestKeyLabel: "\u65B0\u5BC6\u94A5",
      latestMobileLabel: "\u624B\u673A\u914D\u5BF9",
      localOnly: "\u4EC5\u672C\u673A 127.0.0.1 \u8BBF\u95EE",
      missingBin: "\u672A\u5B89\u88C5",
      akOnDesc: "\u5DF2\u5F00\u542F\uFF08\u516C\u7F51\u8BBF\u95EE\u9700\u6821\u9A8C\uFF09",
      akOffDesc: "\u672A\u5F00\u542F\uFF08\u5F00\u542F\u516C\u7F51\u96A7\u9053\u524D\u8BF7\u52A1\u5FC5\u542F\u7528\uFF09",
      aiPromptTitle: "Cloudflare Tunnel \u4E00\u952E AI \u914D\u7F6E\u6307\u4EE4",
      namedHostPrompt: "\u81EA\u5B9A\u4E49\u57DF\u540D (\u63A8\u8350 t3-\u8BBE\u5907\u540D.\u4F60\u7684\u57DF\u540D)",
      namedTokenPrompt: "Cloudflare Tunnel Token (eyJh...)",
      customAkPrompt: "\u81EA\u5B9A\u4E49\u8BBF\u95EE\u5BC6\u7801 (\u81F3\u5C11 8 \u4F4D)",
      mobileLabelPrompt: "\u624B\u673A\u8BBE\u5907\u5907\u6CE8\u540D",
      quickStartedToast: "\u6B63\u5728\u542F\u52A8 Quick \u4E34\u65F6\u96A7\u9053...",
      namedStartedToast: "\u56FA\u5B9A\u57DF\u540D\u96A7\u9053\u5DF2\u4FDD\u5B58\u5E76\u542F\u52A8",
      stoppedToast: "\u96A7\u9053\u5DF2\u505C\u6B62",
      startedToast: "\u6B63\u5728\u62C9\u8D77\u96A7\u9053...",
      cfReadyToast: "cloudflared \u5DF2\u5C31\u7EEA",
      akGeneratedToast: "\u5DF2\u968F\u673A\u751F\u6210\u5E76\u5F00\u542F Access Key",
      akSavedToast: "\u5DF2\u542F\u7528\u81EA\u5B9A\u4E49 Access Key",
      akToggledToast: "Access Key \u72B6\u6001\u5DF2\u66F4\u65B0",
      mobileCreatedToast: "\u5DF2\u751F\u6210\u624B\u673A\u76F4\u8FDE\u914D\u5BF9\u94FE\u63A5",
      actions: {
        quickStart: "\u4E00\u952E\u542F\u52A8 Quick Tunnel (\u4E34\u65F6\u57DF\u540D)",
        namedSetup: "\u914D\u7F6E\u5E76\u542F\u52A8 Named Tunnel (\u56FA\u5B9A\u57DF\u540D)",
        toggleRunStart: "\u542F\u52A8\u96A7\u9053",
        toggleRunStop: "\u505C\u6B62\u96A7\u9053",
        checkCloudflared: "\u68C0\u6D4B / \u81EA\u52A8\u5B89\u88C5 cloudflared",
        genAk: "\u968F\u673A\u751F\u6210\u5E76\u542F\u7528 Access Key",
        customAk: "\u8BBE\u7F6E\u81EA\u5B9A\u4E49 Access Key \u5BC6\u7801",
        toggleAk: "\u5F00\u5173 Access Key \u516C\u7F51\u9501",
        mobilePair: "\u751F\u6210\u624B\u673A App \u76F4\u8FDE\u914D\u5BF9\u7801",
        aiPrompt: "\u67E5\u770B Cloudflare AI \u914D\u7F6E\u6307\u4EE4"
      }
    },
    entries: {
      heading: "SuperAgent \u591A\u6E20\u9053\u63A5\u5165\u70B9",
      countPrefix: "\u5DF2\u914D\u7F6E",
      emptyHint: "\u6682\u65E0\u63A5\u5165\u70B9\uFF0C\u53EF\u76F4\u63A5\u5728\u4E0B\u65B9\u65B0\u589E\u98DE\u4E66\u3001Webhook\u3001Telegram \u6216 Slack \u6E20\u9053\u3002",
      selectedMarker: "*",
      noSelectionToast: "\u8BF7\u5148\u5728\u4E0A\u65B9\u5217\u8868\u9009\u4E2D\u6216\u65B0\u5EFA\u4E00\u4E2A\u63A5\u5165\u70B9",
      simTitle: "\u8DEF\u7531\u4E0E Card 2.0 \u6A21\u62DF\u7ED3\u679C",
      inspectTitle: "\u89E6\u53D1\u8BB0\u5F55\u4E0E\u6295\u9012\u5BA1\u8BA1",
      createdSecretTitle: "\u63A5\u5165\u70B9\u5DF2\u521B\u5EFA\uFF08\u8BF7\u59A5\u5584\u4FDD\u5B58\u9274\u6743\u5BC6\u94A5\uFF09",
      rotatedSecretTitle: "\u5DF2\u8F6E\u6362\u63A5\u5165\u70B9 Bearer \u5BC6\u94A5",
      newNamePrompt: "\u63A5\u5165\u70B9\u663E\u793A\u540D\u79F0",
      feishuAppIdPrompt: "\u98DE\u4E66 App ID (cli_...)",
      feishuSecretPrompt: "\u98DE\u4E66 App Secret",
      tgTokenPrompt: "Telegram Bot Token",
      slackTokenPrompt: "Slack Bot Token (xoxb-...)",
      slackSigningPrompt: "Slack Signing Secret",
      simTextPrompt: "\u8981\u6F14\u7EC3\u7684\u6D88\u606F\u6307\u4EE4",
      createdToast: "\u63A5\u5165\u70B9\u521B\u5EFA\u6210\u529F",
      toggledToast: "\u63A5\u5165\u70B9\u72B6\u6001\u5DF2\u5207\u6362",
      deletedToast: "\u5DF2\u5220\u9664\u63A5\u5165\u70B9",
      rotatedToast: "\u5BC6\u94A5\u5DF2\u8F6E\u6362",
      actions: {
        newFeishu: "+ \u65B0\u5EFA\u98DE\u4E66 / Lark \u673A\u5668\u4EBA",
        newWebhook: "+ \u65B0\u5EFA\u901A\u7528 Webhook (CI/\u544A\u8B66)",
        newTelegram: "+ \u65B0\u5EFA Telegram Bot",
        newSlack: "+ \u65B0\u5EFA Slack App",
        toggleSelected: "\u542F\u52A8 / \u505C\u6B62\u5F53\u524D\u9009\u4E2D\u63A5\u5165\u70B9",
        simulateSelected: "\u6A21\u62DF\u8DEF\u7531\u6F14\u7EC3 (/reins help)",
        inspectSelected: "\u67E5\u770B\u89E6\u53D1\u65E5\u5FD7\u4E0E\u6295\u9012\u8BE6\u60C5",
        rotateSelected: "\u8F6E\u6362 Bearer \u5BC6\u94A5",
        deleteSelected: "\u5220\u9664\u5F53\u524D\u9009\u4E2D\u63A5\u5165\u70B9"
      }
    },
    doctor: {
      heading: "\u7CFB\u7EDF\u5065\u5EB7\u8BCA\u65AD & \u4E09\u7AEF\u5E38\u9A7B\u5B88\u62A4\u670D\u52A1",
      gatewayLabel: "\u672C\u5730\u7F51\u5173",
      rpcLabel: "T3 RPC",
      tunnelLabel: "\u516C\u7F51\u96A7\u9053",
      serviceLabel: "\u5B88\u62A4\u670D\u52A1",
      cliLabel: "\u5168\u5C40 CLI",
      logsHeading: "\u6700\u8FD1\u540E\u53F0\u8FD0\u884C\u65E5\u5FD7",
      logsEmpty: "\uFF08\u6682\u65E0\u540E\u53F0\u65E5\u5FD7\uFF09",
      installedToast: "\u5DF2\u6CE8\u518C\u5E76\u542F\u52A8\u7CFB\u7EDF\u5F00\u673A\u5E38\u9A7B\u670D\u52A1",
      restartedToast: "\u5DF2\u8BF7\u6C42\u91CD\u542F\u540E\u53F0\u670D\u52A1",
      uninstalledToast: "\u5DF2\u505C\u6B62\u5E76\u5378\u8F7D\u540E\u53F0\u670D\u52A1",
      logsRefreshedToast: "\u65E5\u5FD7\u5DF2\u5237\u65B0",
      actions: {
        install: "\u5B89\u88C5\u5E76\u542F\u7528\u5F00\u673A\u5E38\u9A7B\u670D\u52A1",
        restart: "\u91CD\u542F\u540E\u53F0\u670D\u52A1",
        refreshLogs: "\u5237\u65B0\u65E5\u5FD7",
        uninstall: "\u5378\u8F7D\u5E38\u9A7B\u670D\u52A1"
      }
    },
    cancelledToast: "\u5DF2\u53D6\u6D88",
    errorPrefix: "\u5931\u8D25: "
  }
};

// src/tui/ansi.ts
var ANSI_RE = /\x1b\[[0-9;]*[a-zA-Z]/g;
var style = {
  reset: (s) => `${s}\x1B[0m`,
  bold: (s) => `\x1B[1m${s}\x1B[22m`,
  dim: (s) => `\x1B[2m${s}\x1B[22m`,
  inverse: (s) => `\x1B[7m${s}\x1B[27m`,
  cyan: (s) => `\x1B[36m${s}\x1B[39m`,
  green: (s) => `\x1B[32m${s}\x1B[39m`,
  yellow: (s) => `\x1B[33m${s}\x1B[39m`,
  red: (s) => `\x1B[31m${s}\x1B[39m`,
  blue: (s) => `\x1B[34m${s}\x1B[39m`,
  magenta: (s) => `\x1B[35m${s}\x1B[39m`,
  gray: (s) => `\x1B[90m${s}\x1B[39m`
};
function stripAnsi(text) {
  return text.replace(ANSI_RE, "");
}
function isWideCodePoint(cp) {
  if (cp < 4352) return false;
  return cp >= 4352 && cp <= 4447 || cp === 9001 || cp === 9002 || cp >= 11904 && cp <= 12871 && cp !== 12351 || cp >= 12880 && cp <= 19903 || cp >= 19968 && cp <= 42182 || cp >= 43360 && cp <= 43388 || cp >= 44032 && cp <= 55203 || cp >= 63744 && cp <= 64255 || cp >= 65040 && cp <= 65049 || cp >= 65072 && cp <= 65131 || cp >= 65281 && cp <= 65376 || cp >= 65504 && cp <= 65510 || cp >= 127744 && cp <= 129791 || cp >= 131072 && cp <= 262141;
}
function displayWidth(text) {
  const plain = stripAnsi(text);
  let width = 0;
  for (const ch of plain) {
    const cp = ch.codePointAt(0) ?? 0;
    if (cp === 0) continue;
    width += isWideCodePoint(cp) ? 2 : 1;
  }
  return width;
}
function truncateDisplay(text, maxWidth) {
  if (maxWidth <= 0) return "";
  if (displayWidth(text) <= maxWidth) return text;
  const plain = stripAnsi(text);
  const limit = Math.max(0, maxWidth - 1);
  let width = 0;
  let out = "";
  for (const ch of plain) {
    const cw = isWideCodePoint(ch.codePointAt(0) ?? 0) ? 2 : 1;
    if (width + cw > limit) break;
    out += ch;
    width += cw;
  }
  return maxWidth >= 1 ? `${out}\u2026` : out;
}
function padEndDisplay(text, width) {
  const truncated = truncateDisplay(text, width);
  const gap = Math.max(0, width - displayWidth(truncated));
  return `${truncated}${" ".repeat(gap)}`;
}
function drawBox(title, lines, innerWidth) {
  const safeInner = Math.max(24, innerWidth);
  const titleBadge = title ? ` ${title} ` : "";
  const titleLen = displayWidth(titleBadge);
  const remDash = Math.max(1, safeInner - 1 - titleLen);
  const top = style.gray("\u250C\u2500") + style.bold(style.cyan(titleBadge)) + style.gray(`${"\u2500".repeat(remDash)}\u2510`);
  const bottom = style.gray(`\u2514${"\u2500".repeat(safeInner)}\u2518`);
  const body = lines.map(
    (line) => `${style.gray("\u2502")} ${padEndDisplay(line, Math.max(1, safeInner - 2))} ${style.gray("\u2502")}`
  );
  return [top, ...body, bottom];
}

// src/tui/render.ts
function getTabMenuItems(state) {
  const m = TUI_MESSAGES[state.locale];
  if (state.tab === 0) {
    return [
      { id: "pair", label: m.connect.actions.pair },
      { id: "setOrigin", label: m.connect.actions.setOrigin },
      { id: "disconnect", label: m.connect.actions.disconnect },
      { id: "refresh", label: m.connect.actions.refresh }
    ];
  }
  if (state.tab === 1) {
    const isRunning = state.tunnel?.status === "running";
    return [
      { id: "quickStart", label: m.tunnel.actions.quickStart },
      { id: "namedSetup", label: m.tunnel.actions.namedSetup },
      {
        id: "toggleTunnel",
        label: isRunning ? m.tunnel.actions.toggleRunStop : m.tunnel.actions.toggleRunStart
      },
      { id: "checkCloudflared", label: m.tunnel.actions.checkCloudflared },
      { id: "genAk", label: m.tunnel.actions.genAk },
      { id: "customAk", label: m.tunnel.actions.customAk },
      { id: "toggleAk", label: m.tunnel.actions.toggleAk },
      { id: "mobilePair", label: m.tunnel.actions.mobilePair },
      { id: "aiPrompt", label: m.tunnel.actions.aiPrompt }
    ];
  }
  if (state.tab === 2) {
    const entryRows = state.entries.map((entry, idx) => ({
      id: `selectEntry:${idx}`,
      entryIndex: idx,
      label: `${entry.enabled ? "\u25CF" : "\u25CB"} ${entry.name} [${entry.kind}] \xB7 ${entry.runtimeStatus || (entry.enabled ? "active" : "stopped")}`
    }));
    return [
      ...entryRows,
      { id: "newFeishu", label: m.entries.actions.newFeishu },
      { id: "newWebhook", label: m.entries.actions.newWebhook },
      { id: "newTelegram", label: m.entries.actions.newTelegram },
      { id: "newSlack", label: m.entries.actions.newSlack },
      { id: "toggleEntry", label: m.entries.actions.toggleSelected },
      { id: "simulateEntry", label: m.entries.actions.simulateSelected },
      { id: "inspectEntry", label: m.entries.actions.inspectSelected },
      { id: "rotateEntry", label: m.entries.actions.rotateSelected },
      { id: "deleteEntry", label: m.entries.actions.deleteSelected }
    ];
  }
  return [
    { id: "installService", label: m.doctor.actions.install },
    { id: "restartService", label: m.doctor.actions.restart },
    { id: "refreshLogs", label: m.doctor.actions.refreshLogs },
    { id: "uninstallService", label: m.doctor.actions.uninstall }
  ];
}
function kvLine(label, value, valueTone) {
  const formattedVal = valueTone ? valueTone(value) : value;
  return `${style.gray(padEndDisplay(label, 14))} ${formattedVal}`;
}
function renderStatusHeader(state, width) {
  const m = TUI_MESSAGES[state.locale];
  const modeTag = state.connectionMode === "daemon" ? style.green(`\u25CF ${m.modeDaemon}`) : style.yellow(`\u25CF ${m.modeEmbedded}`);
  const langTag = state.locale === "zh" ? `${style.bold(style.cyan("\u4E2D\u6587"))}/${style.dim("EN")}` : `${style.bold(style.cyan("EN"))}/${style.dim("\u4E2D\u6587")}`;
  const titleLeft = `${style.bold(style.cyan("T3 Reins"))} \xB7 ${style.bold(m.appTitle.replace(/^T3 Reins · /, ""))}`;
  const rightMeta = `${modeTag}  ${style.gray(state.proxyOrigin)}  [${langTag}]`;
  const gap = Math.max(2, width - displayWidth(titleLeft) - displayWidth(rightMeta));
  const topBar = `${titleLeft}${" ".repeat(gap)}${rightMeta}`;
  const t3Ok = Boolean(state.t3?.connected);
  const t3Badge = t3Ok ? style.green(`\u25CF ${m.pills.t3Connected}`) : state.t3?.effectiveOrigin ? style.yellow(`\u25CF ${m.pills.t3Pending}`) : style.red(`\u25CB ${m.pills.t3Missing}`);
  const tunOk = state.tunnel?.status === "running" && Boolean(state.tunnel.publicUrl);
  const tunBadge = tunOk ? style.green(`\u25CF ${m.pills.tunnelOn}`) : style.gray(`\u25CB ${m.pills.tunnelOff}`);
  const akBadge = state.accessKey?.enabled ? style.green(`\u25CF ${m.pills.akOn}`) : style.yellow(`\u25CB ${m.pills.akOff}`);
  const svcBadge = state.service?.running ? style.green(`\u25CF ${m.pills.svcOn}`) : style.gray(`\u25CB ${m.pills.svcOff}`);
  const pillsLine = `${t3Badge}   ${tunBadge}   ${akBadge}   ${svcBadge}`;
  const tabsLine = m.tabs.map(
    (label, idx) => idx === state.tab ? style.inverse(style.bold(` ${label} `)) : style.dim(` ${label} `)
  ).join("  ");
  return [topBar, pillsLine, style.gray("\u2500".repeat(Math.max(20, width))), tabsLine];
}
function renderTabOverviewLines(state, innerWidth) {
  const m = TUI_MESSAGES[state.locale];
  const w = Math.max(30, innerWidth - 4);
  if (state.tab === 0) {
    const t3 = state.t3;
    const statusText = t3?.connected ? m.connect.connectedVal : t3?.effectiveOrigin ? m.connect.pendingVal : m.connect.missingVal;
    const statusColor = t3?.connected ? style.green : t3?.effectiveOrigin ? style.yellow : style.red;
    const projects = state.projects.length > 0 ? state.projects.map((p) => `${p.title} (${p.workspaceRoot})`).slice(0, 3).join(", ") : m.connect.noProjects;
    const providers = state.providers.length > 0 ? state.providers.slice(0, 6).map((p) => `${p.displayName || p.instanceId}:${p.status}`).join(", ") : "\u2014";
    return {
      title: m.connect.heading,
      lines: [
        kvLine(m.connect.origin, t3?.effectiveOrigin || "\u2014"),
        kvLine(
          m.connect.version,
          t3?.serverVersion ? `v${t3.serverVersion} (PID ${t3.pid ?? "\u2014"})` : "\u2014"
        ),
        kvLine(m.connect.status, statusText, statusColor),
        kvLine(m.connect.projectsLabel, truncateDisplay(projects, w)),
        kvLine(m.connect.providersLabel, truncateDisplay(providers, w))
      ]
    };
  }
  if (state.tab === 1) {
    const tun = state.tunnel;
    const ak = state.accessKey;
    const lines2 = [
      kvLine(
        m.tunnel.modeLabel,
        `${tun?.mode || "off"} \xB7 ${tun?.protocol || "auto"}${tun?.activeProtocol ? ` (${tun.activeProtocol})` : ""}`
      ),
      kvLine(
        m.tunnel.statusLabel,
        tun?.status || "stopped",
        tun?.status === "running" ? style.green : tun?.status === "error" ? style.red : style.gray
      ),
      kvLine(
        m.tunnel.publicUrlLabel,
        tun?.publicUrl || m.tunnel.localOnly,
        tun?.publicUrl ? style.cyan : style.gray
      ),
      kvLine(m.tunnel.suggestedLabel, tun?.suggestedHostname || "t3-host.your-domain.com"),
      kvLine(
        m.tunnel.cloudflaredLabel,
        tun?.cloudflaredAvailable ? tun.cloudflaredVersion || "ready" : m.tunnel.missingBin,
        tun?.cloudflaredAvailable ? style.green : style.yellow
      ),
      kvLine(
        m.tunnel.akLabel,
        ak?.enabled ? m.tunnel.akOnDesc : m.tunnel.akOffDesc,
        ak?.enabled ? style.green : style.yellow
      )
    ];
    if (state.latestGeneratedKey) {
      lines2.push(kvLine(m.tunnel.latestKeyLabel, state.latestGeneratedKey, style.bold));
    }
    if (state.latestMobileUrl) {
      lines2.push(kvLine(m.tunnel.latestMobileLabel, truncateDisplay(state.latestMobileUrl, w), style.cyan));
    }
    return { title: m.tunnel.heading, lines: lines2 };
  }
  if (state.tab === 2) {
    const lines2 = [
      kvLine(
        m.entries.countPrefix,
        `${state.entries.filter((e) => e.enabled).length} / ${state.entries.length}`
      )
    ];
    if (state.entries.length === 0) {
      lines2.push(style.dim(m.entries.emptyHint));
    } else {
      const selected = state.entries[state.selectedEntryIndex];
      if (selected) {
        lines2.push(
          kvLine(
            "Selected",
            `${selected.name} (${selected.kind}) -> ${selected.webhookUrl}`,
            style.cyan
          )
        );
      }
    }
    return { title: m.entries.heading, lines: lines2 };
  }
  const svc = state.service;
  const logLines = state.logs ? [...state.logs.stderr ? state.logs.stderr.split(/\r?\n/).slice(-3) : [], ...state.logs.stdout ? state.logs.stdout.split(/\r?\n/).slice(-4) : []].filter((l) => l.trim().length > 0).slice(-5) : [];
  const lines = [
    kvLine(m.doctor.gatewayLabel, state.proxyOrigin, style.green),
    kvLine(
      m.doctor.rpcLabel,
      state.t3?.connected ? state.t3.effectiveOrigin || "connected" : m.connect.missingVal,
      state.t3?.connected ? style.green : style.yellow
    ),
    kvLine(
      m.doctor.tunnelLabel,
      state.tunnel?.publicUrl || m.tunnel.localOnly,
      state.tunnel?.status === "running" ? style.green : style.gray
    ),
    kvLine(
      m.doctor.serviceLabel,
      svc ? `${svc.manager} \xB7 ${svc.running ? `running (PID ${svc.pid ?? "\u2014"})` : svc.installed ? "installed (stopped)" : "not installed"}` : "\u2014",
      svc?.running ? style.green : style.gray
    ),
    kvLine(m.doctor.cliLabel, svc?.cliInstalled ? svc.cliPath : "not linked"),
    style.dim(`\u2500\u2500 ${m.doctor.logsHeading} \u2500\u2500`),
    ...logLines.length > 0 ? logLines.map((l) => style.dim(truncateDisplay(l, w + 10))) : [style.dim(m.doctor.logsEmpty)]
  ];
  return { title: m.doctor.heading, lines };
}
function renderTuiScreen(state, cols = 100, rows = 30) {
  const m = TUI_MESSAGES[state.locale];
  const width = Math.max(64, Math.min(120, cols - 2));
  const out = [];
  out.push(...renderStatusHeader(state, width));
  if (state.overlay) {
    const maxBodyRows = Math.max(6, rows - 9);
    const maxScroll = Math.max(0, state.overlay.lines.length - maxBodyRows);
    const scroll = Math.max(0, Math.min(state.overlay.scroll, maxScroll));
    const visible = state.overlay.lines.slice(scroll, scroll + maxBodyRows);
    const wrappedNotice = state.overlay.lines.length > maxBodyRows ? [
      ...visible,
      style.dim(
        `[${scroll + 1}-${Math.min(state.overlay.lines.length, scroll + maxBodyRows)} / ${state.overlay.lines.length}]`
      )
    ] : visible;
    out.push(...drawBox(state.overlay.title, wrappedNotice, width - 2));
  } else {
    const overview = renderTabOverviewLines(state, width - 2);
    out.push(...drawBox(overview.title, overview.lines, width - 2));
    const items = getTabMenuItems(state);
    const activeIdx = Math.max(0, Math.min(state.cursor, Math.max(0, items.length - 1)));
    const menuLines = items.map((item, idx) => {
      const isCursor = idx === activeIdx;
      const isSelectedEntry = state.tab === 2 && item.entryIndex !== void 0 && item.entryIndex === state.selectedEntryIndex;
      const prefix = isCursor ? style.bold(style.cyan("\u25B8 ")) : "  ";
      const suffix = isSelectedEntry ? style.bold(style.green(` ${m.entries.selectedMarker}`)) : "";
      const text = isCursor ? style.bold(item.label) : item.label;
      return `${prefix}${text}${suffix}`;
    });
    out.push(...drawBox(m.actionsHeading, menuLines, width - 2));
  }
  if (state.prompt) {
    const shownVal = state.prompt.secret ? "\u2022".repeat(state.prompt.value.length) : state.prompt.value;
    const displayVal = shownVal || style.dim(state.prompt.placeholder || "");
    out.push(
      ...drawBox(
        state.prompt.label,
        [`> ${displayVal}${style.inverse(" ")}`],
        width - 2
      )
    );
  }
  if (state.toast) {
    const color = state.toast.tone === "error" ? style.red : state.toast.tone === "success" ? style.green : style.cyan;
    out.push(color(`  \u2022 ${truncateDisplay(state.toast.text, width - 6)}`));
  }
  const legend = state.prompt ? m.legendPrompt : state.overlay ? m.legendOverlay : m.legendMain;
  out.push(style.dim(truncateDisplay(legend, width)));
  return out.join("\n");
}

// src/tui/app.ts
async function fetchJson(url, init) {
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers ?? {}
    },
    signal: init?.signal ?? AbortSignal.timeout(1e4)
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : {};
  if (!res.ok) {
    throw new Error(typeof data.error === "string" ? data.error : `HTTP ${res.status}`);
  }
  return data;
}
async function isReachable(origin) {
  try {
    const res = await fetch(`${origin}/api/reins/status`, {
      signal: AbortSignal.timeout(800)
    });
    return res.ok;
  } catch {
    return false;
  }
}
async function runTui(options) {
  const preferredOrigin = `http://${options.host}:${options.port}`;
  let baseOrigin = preferredOrigin;
  let embedded = null;
  let connectionMode = "daemon";
  if (!await isReachable(preferredOrigin)) {
    embedded = await options.startEmbedded();
    baseOrigin = embedded.origin;
    connectionMode = "embedded";
  }
  let state = {
    locale: detectDefaultTuiLocale(options.lang),
    tab: 0,
    cursor: 0,
    selectedEntryIndex: 0,
    connectionMode,
    proxyOrigin: baseOrigin,
    t3: null,
    tunnel: null,
    accessKey: null,
    service: null,
    projects: [],
    providers: [],
    entries: [],
    logs: null,
    latestGeneratedKey: null,
    latestMobileUrl: null,
    prompt: null,
    overlay: null,
    toast: null
  };
  let activePrompt = null;
  let busy = false;
  let cleanedUp = false;
  const setToast = (text, tone = "info") => {
    state = { ...state, toast: { text, tone } };
  };
  const refreshAll = async (includeLogs = state.tab === 3) => {
    const [statusData, entriesData, logsData] = await Promise.all([
      fetchJson(`${baseOrigin}/api/reins/status`),
      fetchJson(`${baseOrigin}/api/reins/entries`),
      includeLogs ? fetchJson(`${baseOrigin}/api/reins/service/logs?lines=30`).catch(() => null) : Promise.resolve(state.logs)
    ]);
    const nextEntries = entriesData.entries ?? [];
    const boundedEntryIdx = nextEntries.length > 0 ? Math.min(state.selectedEntryIndex, nextEntries.length - 1) : 0;
    const tempState = {
      ...state,
      proxyOrigin: statusData.proxyOrigin || baseOrigin,
      t3: statusData.t3,
      tunnel: statusData.tunnel,
      accessKey: statusData.accessKey,
      service: statusData.service,
      projects: statusData.projects ?? [],
      providers: statusData.providers ?? [],
      entries: nextEntries,
      selectedEntryIndex: boundedEntryIdx,
      logs: logsData
    };
    const menuLen = getTabMenuItems(tempState).length;
    state = {
      ...tempState,
      cursor: menuLen > 0 ? Math.min(tempState.cursor, menuLen - 1) : 0
    };
  };
  await refreshAll(true);
  if (options.once || !process.stdin.isTTY || !process.stdout.isTTY) {
    process.stdout.write(`${renderTuiScreen(state, process.stdout.columns || 100, process.stdout.rows || 32)}
`);
    if (embedded) await embedded.stop();
    return;
  }
  const draw = () => {
    const cols = process.stdout.columns || 100;
    const rows = process.stdout.rows || 30;
    const frame = renderTuiScreen(state, cols, rows);
    process.stdout.write(`\x1B[2J\x1B[H${frame}`);
  };
  const askPrompt = (cfg) => new Promise((resolve7) => {
    activePrompt = { ...cfg, resolve: resolve7 };
    state = {
      ...state,
      prompt: {
        label: cfg.label,
        value: cfg.initialValue ?? "",
        placeholder: cfg.placeholder,
        secret: cfg.secret
      }
    };
    draw();
  });
  const openOverlay = (title, content) => {
    const lines = content.split(/\r?\n/);
    state = {
      ...state,
      overlay: { title, lines, scroll: 0 }
    };
    draw();
  };
  const getSelectedEntry = () => {
    if (state.entries.length === 0) return null;
    return state.entries[state.selectedEntryIndex] ?? state.entries[0] ?? null;
  };
  const runSelectedAction = async () => {
    const m = TUI_MESSAGES[state.locale];
    const items = getTabMenuItems(state);
    const chosen = items[state.cursor];
    if (!chosen) return;
    if (chosen.entryIndex !== void 0) {
      state = { ...state, selectedEntryIndex: chosen.entryIndex };
      draw();
      return;
    }
    busy = true;
    try {
      switch (chosen.id) {
        case "pair": {
          const val = await askPrompt({
            label: m.connect.pairPromptTitle,
            placeholder: m.connect.pairPromptPlaceholder
          });
          if (val === null || !val.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          await fetchJson(`${baseOrigin}/api/reins/t3/pair`, {
            method: "POST",
            body: JSON.stringify({ pairingInput: val.trim() })
          });
          await refreshAll();
          setToast(m.connect.pairedToast, "success");
          break;
        }
        case "setOrigin": {
          const val = await askPrompt({
            label: m.connect.originPromptTitle,
            initialValue: state.t3?.effectiveOrigin || "http://127.0.0.1:3773",
            placeholder: m.connect.originPromptPlaceholder
          });
          if (val === null || !val.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          await fetchJson(`${baseOrigin}/api/reins/t3/pair`, {
            method: "POST",
            body: JSON.stringify({ pairingInput: "", origin: val.trim() })
          });
          await refreshAll();
          setToast(m.connect.pairedToast, "success");
          break;
        }
        case "disconnect": {
          await fetchJson(`${baseOrigin}/api/reins/t3/disconnect`, { method: "POST", body: "{}" });
          await refreshAll();
          setToast(m.connect.disconnectedToast);
          break;
        }
        case "refresh": {
          await refreshAll(true);
          setToast(m.connect.refreshedToast, "success");
          break;
        }
        case "quickStart": {
          await fetchJson(`${baseOrigin}/api/reins/tunnel`, {
            method: "PUT",
            body: JSON.stringify({
              mode: "quick",
              protocol: state.tunnel?.protocol || "auto",
              autoStart: state.tunnel?.autoStart ?? false
            })
          });
          await fetchJson(`${baseOrigin}/api/reins/tunnel/start`, { method: "POST", body: "{}" });
          await refreshAll();
          setToast(m.tunnel.quickStartedToast, "success");
          break;
        }
        case "namedSetup": {
          const host = await askPrompt({
            label: m.tunnel.namedHostPrompt,
            initialValue: state.tunnel?.namedHostname || state.tunnel?.suggestedHostname || "t3-host.your-domain.com"
          });
          if (host === null || !host.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          const token = await askPrompt({
            label: m.tunnel.namedTokenPrompt,
            secret: true
          });
          if (token === null) {
            setToast(m.cancelledToast);
            break;
          }
          await fetchJson(`${baseOrigin}/api/reins/tunnel`, {
            method: "PUT",
            body: JSON.stringify({
              mode: "named",
              namedHostname: host.trim(),
              ...token.trim() ? { namedToken: token.trim() } : {},
              protocol: state.tunnel?.protocol || "auto",
              autoStart: true
            })
          });
          await fetchJson(`${baseOrigin}/api/reins/tunnel/start`, { method: "POST", body: "{}" });
          await refreshAll();
          setToast(m.tunnel.namedStartedToast, "success");
          break;
        }
        case "toggleTunnel": {
          if (state.tunnel?.status === "running") {
            await fetchJson(`${baseOrigin}/api/reins/tunnel/stop`, { method: "POST", body: "{}" });
            await refreshAll();
            setToast(m.tunnel.stoppedToast);
          } else {
            await fetchJson(`${baseOrigin}/api/reins/tunnel/start`, { method: "POST", body: "{}" });
            await refreshAll();
            setToast(m.tunnel.startedToast, "success");
          }
          break;
        }
        case "checkCloudflared": {
          const res = await fetchJson(
            `${baseOrigin}/api/reins/tunnel/install-cloudflared`,
            { method: "POST", body: "{}" }
          );
          await refreshAll();
          setToast(`${m.tunnel.cfReadyToast}: ${res.version || res.path}`, "success");
          break;
        }
        case "genAk": {
          const res = await fetchJson(
            `${baseOrigin}/api/reins/access-key/configure`,
            { method: "POST", body: JSON.stringify({ generate: true, enabled: true }) }
          );
          state = { ...state, latestGeneratedKey: res.generatedKey ?? null };
          await refreshAll();
          setToast(m.tunnel.akGeneratedToast, "success");
          break;
        }
        case "customAk": {
          const key = await askPrompt({
            label: m.tunnel.customAkPrompt,
            secret: true
          });
          if (key === null || !key.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          await fetchJson(`${baseOrigin}/api/reins/access-key/configure`, {
            method: "POST",
            body: JSON.stringify({ customKey: key.trim(), enabled: true })
          });
          await refreshAll();
          setToast(m.tunnel.akSavedToast, "success");
          break;
        }
        case "toggleAk": {
          await fetchJson(`${baseOrigin}/api/reins/access-key/configure`, {
            method: "POST",
            body: JSON.stringify({ enabled: !state.accessKey?.enabled })
          });
          await refreshAll();
          setToast(m.tunnel.akToggledToast, "success");
          break;
        }
        case "mobilePair": {
          const label = await askPrompt({
            label: m.tunnel.mobileLabelPrompt,
            initialValue: "Mobile App"
          });
          if (label === null) {
            setToast(m.cancelledToast);
            break;
          }
          const linkRes = await fetchJson(
            `${baseOrigin}/api/reins/t3/mobile-pairing-link`,
            { method: "POST", body: JSON.stringify({ label: label.trim() || "Mobile App" }) }
          );
          state = { ...state, latestMobileUrl: linkRes.pairingUrl };
          await refreshAll();
          setToast(m.tunnel.mobileCreatedToast, "success");
          break;
        }
        case "aiPrompt": {
          const res = await fetchJson(
            `${baseOrigin}/api/reins/tunnel/prompt?mode=named&lang=${state.locale}`
          );
          openOverlay(m.tunnel.aiPromptTitle, res.prompt);
          break;
        }
        case "newFeishu": {
          const name = await askPrompt({
            label: m.entries.newNamePrompt,
            initialValue: "feishu-entry"
          });
          if (name === null || !name.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          const appId = await askPrompt({ label: m.entries.feishuAppIdPrompt });
          if (appId === null || !appId.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          const appSecret = await askPrompt({
            label: m.entries.feishuSecretPrompt,
            secret: true
          });
          if (appSecret === null || !appSecret.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          const created = await fetchJson(
            `${baseOrigin}/api/reins/entries`,
            {
              method: "POST",
              body: JSON.stringify({
                kind: "feishu",
                name: name.trim(),
                config: {
                  appId: appId.trim(),
                  appSecret: appSecret.trim(),
                  connectionMode: "websocket"
                },
                runsPerHour: 20
              })
            }
          );
          await refreshAll();
          setToast(m.entries.createdToast, "success");
          if (created.secret) {
            openOverlay(m.entries.createdSecretTitle, created.secret);
          }
          break;
        }
        case "newWebhook": {
          const name = await askPrompt({
            label: m.entries.newNamePrompt,
            initialValue: "ci-webhook"
          });
          if (name === null || !name.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          const created = await fetchJson(
            `${baseOrigin}/api/reins/entries`,
            {
              method: "POST",
              body: JSON.stringify({
                kind: "webhook",
                name: name.trim(),
                config: { title: name.trim(), autonomy: "hitl", dedupeWindowSec: 60 },
                runsPerHour: 20
              })
            }
          );
          await refreshAll();
          setToast(m.entries.createdToast, "success");
          openOverlay(
            m.entries.createdSecretTitle,
            `Webhook URL: ${created.entry.webhookUrl}
Bearer Secret: ${created.secret || "(none)"}`
          );
          break;
        }
        case "newTelegram": {
          const name = await askPrompt({
            label: m.entries.newNamePrompt,
            initialValue: "telegram-bot"
          });
          if (name === null || !name.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          const botToken = await askPrompt({ label: m.entries.tgTokenPrompt, secret: true });
          if (botToken === null || !botToken.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          await fetchJson(`${baseOrigin}/api/reins/entries`, {
            method: "POST",
            body: JSON.stringify({
              kind: "telegram",
              name: name.trim(),
              config: { botToken: botToken.trim() },
              runsPerHour: 20
            })
          });
          await refreshAll();
          setToast(m.entries.createdToast, "success");
          break;
        }
        case "newSlack": {
          const name = await askPrompt({
            label: m.entries.newNamePrompt,
            initialValue: "slack-app"
          });
          if (name === null || !name.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          const botToken = await askPrompt({ label: m.entries.slackTokenPrompt, secret: true });
          if (botToken === null || !botToken.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          const signingSecret = await askPrompt({
            label: m.entries.slackSigningPrompt,
            secret: true
          });
          if (signingSecret === null || !signingSecret.trim()) {
            setToast(m.cancelledToast);
            break;
          }
          await fetchJson(`${baseOrigin}/api/reins/entries`, {
            method: "POST",
            body: JSON.stringify({
              kind: "slack",
              name: name.trim(),
              config: { botToken: botToken.trim(), signingSecret: signingSecret.trim() },
              runsPerHour: 20
            })
          });
          await refreshAll();
          setToast(m.entries.createdToast, "success");
          break;
        }
        case "toggleEntry": {
          const entry = getSelectedEntry();
          if (!entry) {
            setToast(m.entries.noSelectionToast, "error");
            break;
          }
          const op = entry.enabled ? "stop" : "start";
          await fetchJson(`${baseOrigin}/api/reins/entries/${encodeURIComponent(entry.id)}/${op}`, {
            method: "POST",
            body: "{}"
          });
          await refreshAll();
          setToast(m.entries.toggledToast, "success");
          break;
        }
        case "simulateEntry": {
          const entry = getSelectedEntry();
          if (!entry) {
            setToast(m.entries.noSelectionToast, "error");
            break;
          }
          const text = await askPrompt({
            label: m.entries.simTextPrompt,
            initialValue: "/reins help"
          });
          if (text === null) {
            setToast(m.cancelledToast);
            break;
          }
          const sim = await fetchJson(
            `${baseOrigin}/api/reins/entries/${encodeURIComponent(entry.id)}/simulate`,
            { method: "POST", body: JSON.stringify({ text: text.trim() || "/reins help" }) }
          );
          openOverlay(m.entries.simTitle, JSON.stringify(sim, null, 2));
          break;
        }
        case "inspectEntry": {
          const entry = getSelectedEntry();
          if (!entry) {
            setToast(m.entries.noSelectionToast, "error");
            break;
          }
          const ins = await fetchJson(
            `${baseOrigin}/api/reins/entries/${encodeURIComponent(entry.id)}/inspect`
          );
          openOverlay(m.entries.inspectTitle, JSON.stringify(ins, null, 2));
          break;
        }
        case "rotateEntry": {
          const entry = getSelectedEntry();
          if (!entry) {
            setToast(m.entries.noSelectionToast, "error");
            break;
          }
          const rot = await fetchJson(
            `${baseOrigin}/api/reins/entries/${encodeURIComponent(entry.id)}/rotate-secret`,
            { method: "POST", body: "{}" }
          );
          await refreshAll();
          setToast(m.entries.rotatedToast, "success");
          if (rot.secret) {
            openOverlay(m.entries.rotatedSecretTitle, rot.secret);
          }
          break;
        }
        case "deleteEntry": {
          const entry = getSelectedEntry();
          if (!entry) {
            setToast(m.entries.noSelectionToast, "error");
            break;
          }
          await fetchJson(`${baseOrigin}/api/reins/entries/${encodeURIComponent(entry.id)}`, {
            method: "DELETE"
          });
          await refreshAll();
          setToast(m.entries.deletedToast);
          break;
        }
        case "installService": {
          await fetchJson(`${baseOrigin}/api/reins/service/install`, { method: "POST", body: "{}" });
          await refreshAll(true);
          setToast(m.doctor.installedToast, "success");
          break;
        }
        case "restartService": {
          await fetchJson(`${baseOrigin}/api/reins/service/restart`, { method: "POST", body: "{}" });
          setToast(m.doctor.restartedToast, "success");
          setTimeout(() => {
            void refreshAll(true).then(draw).catch(() => {
            });
          }, 900);
          break;
        }
        case "refreshLogs": {
          await refreshAll(true);
          setToast(m.doctor.logsRefreshedToast, "success");
          break;
        }
        case "uninstallService": {
          await fetchJson(`${baseOrigin}/api/reins/service/uninstall`, { method: "POST", body: "{}" });
          await refreshAll(true);
          setToast(m.doctor.uninstalledToast);
          break;
        }
      }
    } catch (err) {
      setToast(`${m.errorPrefix}${err instanceof Error ? err.message : String(err)}`, "error");
    } finally {
      busy = false;
      draw();
    }
  };
  await new Promise((resolveExit) => {
    const cleanup = () => {
      if (cleanedUp) return;
      cleanedUp = true;
      clearInterval(pollTimer);
      process.stdout.off("resize", draw);
      process.off("SIGINT", requestExit);
      process.off("SIGTERM", requestExit);
      process.stdin.off("keypress", onKeypress);
      if (process.stdin.isTTY) {
        try {
          process.stdin.setRawMode(false);
        } catch {
        }
        process.stdin.pause();
      }
      process.stdout.write("\x1B[?25h\x1B[?1049l");
    };
    const requestExit = () => {
      cleanup();
      resolveExit();
    };
    const pollTimer = setInterval(() => {
      if (busy || activePrompt || state.overlay) return;
      void refreshAll(state.tab === 3).then(draw).catch(() => {
      });
    }, 3e3);
    const onKeypress = (str, key) => {
      if (key.ctrl && key.name === "c") {
        if (activePrompt) {
          const p = activePrompt;
          activePrompt = null;
          state = { ...state, prompt: null };
          p.resolve(null);
          draw();
          return;
        }
        requestExit();
        return;
      }
      if (activePrompt) {
        if (key.name === "escape") {
          const p = activePrompt;
          activePrompt = null;
          state = { ...state, prompt: null };
          p.resolve(null);
          draw();
          return;
        }
        if (key.name === "return" || key.name === "enter") {
          const p = activePrompt;
          const submitted = state.prompt?.value ?? "";
          activePrompt = null;
          state = { ...state, prompt: null };
          p.resolve(submitted);
          draw();
          return;
        }
        if (key.name === "backspace") {
          const cur = state.prompt?.value ?? "";
          if (state.prompt && cur.length > 0) {
            state = { ...state, prompt: { ...state.prompt, value: cur.slice(0, -1) } };
            draw();
          }
          return;
        }
        if (key.ctrl && key.name === "u") {
          if (state.prompt) {
            state = { ...state, prompt: { ...state.prompt, value: "" } };
            draw();
          }
          return;
        }
        if (str && !key.ctrl && !key.meta) {
          const cleaned = str.replace(/[\r\n]/g, "");
          if (cleaned && state.prompt) {
            state = {
              ...state,
              prompt: { ...state.prompt, value: state.prompt.value + cleaned }
            };
            draw();
          }
        }
        return;
      }
      if (state.overlay) {
        const maxScroll = Math.max(
          0,
          state.overlay.lines.length - Math.max(6, (process.stdout.rows || 30) - 9)
        );
        if (key.name === "escape" || key.name === "return" || key.name === "enter" || str === "q") {
          state = { ...state, overlay: null };
          draw();
          return;
        }
        if (key.name === "up" || str === "k") {
          state = {
            ...state,
            overlay: { ...state.overlay, scroll: Math.max(0, state.overlay.scroll - 1) }
          };
          draw();
          return;
        }
        if (key.name === "down" || str === "j") {
          state = {
            ...state,
            overlay: { ...state.overlay, scroll: Math.min(maxScroll, state.overlay.scroll + 1) }
          };
          draw();
          return;
        }
        if (key.name === "pageup") {
          state = {
            ...state,
            overlay: { ...state.overlay, scroll: Math.max(0, state.overlay.scroll - 10) }
          };
          draw();
          return;
        }
        if (key.name === "pagedown") {
          state = {
            ...state,
            overlay: { ...state.overlay, scroll: Math.min(maxScroll, state.overlay.scroll + 10) }
          };
          draw();
          return;
        }
        return;
      }
      if (str === "q") {
        requestExit();
        return;
      }
      if (str === "l") {
        state = { ...state, locale: state.locale === "zh" ? "en" : "zh" };
        draw();
        return;
      }
      if (str === "r") {
        void refreshAll(true).then(() => {
          setToast(TUI_MESSAGES[state.locale].connect.refreshedToast, "success");
          draw();
        }).catch((err) => {
          setToast(
            `${TUI_MESSAGES[state.locale].errorPrefix}${err instanceof Error ? err.message : String(err)}`,
            "error"
          );
          draw();
        });
        return;
      }
      if (str === "1" || str === "2" || str === "3" || str === "4") {
        const nextTab = Number(str) - 1;
        state = { ...state, tab: nextTab, cursor: 0, toast: null };
        if (nextTab === 3) {
          void refreshAll(true).then(draw).catch(draw);
        } else {
          draw();
        }
        return;
      }
      if (key.name === "tab" || key.name === "right") {
        const delta = key.shift ? 3 : 1;
        const nextTab = (state.tab + delta) % 4;
        state = { ...state, tab: nextTab, cursor: 0, toast: null };
        if (nextTab === 3) {
          void refreshAll(true).then(draw).catch(draw);
        } else {
          draw();
        }
        return;
      }
      if (key.name === "left") {
        const nextTab = (state.tab + 3) % 4;
        state = { ...state, tab: nextTab, cursor: 0, toast: null };
        if (nextTab === 3) {
          void refreshAll(true).then(draw).catch(draw);
        } else {
          draw();
        }
        return;
      }
      const items = getTabMenuItems(state);
      if (key.name === "up" || str === "k") {
        if (items.length > 0) {
          state = {
            ...state,
            cursor: (state.cursor - 1 + items.length) % items.length
          };
          draw();
        }
        return;
      }
      if (key.name === "down" || str === "j") {
        if (items.length > 0) {
          state = {
            ...state,
            cursor: (state.cursor + 1) % items.length
          };
          draw();
        }
        return;
      }
      if (key.name === "return" || key.name === "enter") {
        if (!busy) {
          void runSelectedAction();
        }
      }
    };
    NodeReadline.emitKeypressEvents(process.stdin);
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.on("keypress", onKeypress);
    process.stdout.on("resize", draw);
    process.on("SIGINT", requestExit);
    process.on("SIGTERM", requestExit);
    process.stdout.write("\x1B[?1049h\x1B[?25l");
    draw();
  });
  if (embedded) {
    await embedded.stop();
  }
}

// src/tunnel/cloudflared.ts
import * as NodeChildProcess3 from "node:child_process";
import * as NodeCrypto9 from "node:crypto";
import * as NodeFS7 from "node:fs";
import * as NodeOS4 from "node:os";
import * as NodePath8 from "node:path";
var CF_TUNNEL_CONFIG_KV = "cf_tunnel_config";
var CF_TUNNEL_TOKEN_SECRET = "cf_tunnel_token";
var SECRET_MASK = "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022";
var FORCE_KILL_AFTER_MS = 5e3;
var READINESS_INTERVAL_MS = 15e3;
var RESTART_BASE_MS = 1500;
var RESTART_MAX_MS = 6e4;
var METRICS_LINE_RE = /\bStarting metrics server on (127\.0\.0\.1:\d+)\/metrics\b/u;
var QUICK_TUNNEL_URL_RE = /https:\/\/[a-z0-9-]+\.trycloudflare\.com/iu;
var PROTOCOL_RE = /\bprotocol=(\w+)/u;
var REGISTERED_RE = /\bRegistered tunnel connection\b/iu;
var QUIC_TIMEOUT_RE = /\b(?:timeout: no recent network activity|initial tunnel connection failed)\b/iu;
var CLOUDFLARED_VERSION = "2026.10.4";
var RELEASE_ASSETS = {
  "darwin-arm64": {
    url: `https://github.com/cloudflare/cloudflared/releases/download/${CLOUDFLARED_VERSION}/cloudflared-darwin-arm64.tgz`,
    sha256: "68b6bc4080ac1330234db2a9002d07f98b000537a1bd531a687b660d4160fa7f",
    archive: "tgz"
  },
  "darwin-x64": {
    url: `https://github.com/cloudflare/cloudflared/releases/download/${CLOUDFLARED_VERSION}/cloudflared-darwin-amd64.tgz`,
    sha256: "f11fbef4207d715892331917dafd437f032cf4b7137ed64dea3008338c1c613d",
    archive: "tgz"
  },
  "linux-arm64": {
    url: `https://github.com/cloudflare/cloudflared/releases/download/${CLOUDFLARED_VERSION}/cloudflared-linux-arm64`,
    sha256: "2b7203b4fb0ba28a0c1e12f8855ce2c25f76d266a8d5edafac5540b6812acff6",
    archive: "binary"
  },
  "linux-x64": {
    url: `https://github.com/cloudflare/cloudflared/releases/download/${CLOUDFLARED_VERSION}/cloudflared-linux-amd64`,
    sha256: "ae5e8add7884b0531d66bbca4570d1de491ff6da51e4ebe7eb160cdf241d9e42",
    archive: "binary"
  },
  "win32-x64": {
    url: `https://github.com/cloudflare/cloudflared/releases/download/${CLOUDFLARED_VERSION}/cloudflared-windows-amd64.exe`,
    sha256: "411b16d40c8d872243efeb52c550053d00af0a8a97fbb32e730fb8aba429eaa8",
    archive: "binary"
  },
  "win32-arm64": {
    url: `https://github.com/cloudflare/cloudflared/releases/download/${CLOUDFLARED_VERSION}/cloudflared-windows-amd64.exe`,
    sha256: "411b16d40c8d872243efeb52c550053d00af0a8a97fbb32e730fb8aba429eaa8",
    archive: "binary"
  }
};
var DEFAULT_CONFIG = {
  mode: "off",
  namedHostname: null,
  externalUrl: null,
  autoStart: false,
  protocol: "auto"
};
function createInitialRuntime() {
  return {
    status: "stopped",
    publicUrl: null,
    activeProtocol: null,
    pid: null,
    readyConnections: null,
    lastError: null,
    metricsAddress: null,
    http2Fallback: false
  };
}
function normalizeHostname(raw) {
  if (!raw) return null;
  const trimmed = raw.trim().replace(/^https?:\/\//i, "").replace(/\/.*$/, "");
  return trimmed.length > 0 ? trimmed : null;
}
function normalizeExternalUrl(raw) {
  if (!raw) return null;
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (!trimmed) return null;
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    return new URL(withScheme).origin;
  } catch {
    return null;
  }
}
function readCommandVersion(binPath) {
  try {
    const out = NodeChildProcess3.execFileSync(binPath, ["--version"], {
      encoding: "utf8",
      timeout: 3e3
    });
    const m = /cloudflared version ([^\s(]+)/i.exec(out);
    return m?.[1] ?? out.trim().split("\n")[0]?.slice(0, 64) ?? null;
  } catch {
    return null;
  }
}
function findInPath(exeName) {
  const pathEnv = process.env.PATH ?? "";
  for (const dir of pathEnv.split(NodePath8.delimiter)) {
    if (!dir) continue;
    const candidate = NodePath8.join(dir, exeName);
    if (NodeFS7.existsSync(candidate)) {
      try {
        NodeFS7.accessSync(candidate, NodeFS7.constants.X_OK);
        return candidate;
      } catch {
      }
    }
  }
  return null;
}
function findInT3UserdataReadonly(exeName) {
  const base = NodePath8.join(NodeOS4.homedir(), ".t3", "userdata", "tools", "cloudflared");
  if (!NodeFS7.existsSync(base)) return null;
  try {
    const versions = NodeFS7.readdirSync(base);
    for (const ver of versions) {
      const candidate = NodePath8.join(base, ver, `${process.platform}-${process.arch}`, exeName);
      if (NodeFS7.existsSync(candidate)) {
        try {
          NodeFS7.accessSync(candidate, NodeFS7.constants.X_OK);
          return candidate;
        } catch {
        }
      }
    }
  } catch {
  }
  return null;
}
var CloudflareTunnelManager = class {
  store;
  dataDir;
  localPort;
  runtime = createInitialRuntime();
  child = null;
  metricsTimer = null;
  restartTimer = null;
  generation = 0;
  desiredRunning = false;
  constructor(options) {
    this.store = options.store;
    this.dataDir = options.dataDir;
    this.localPort = options.localPort;
  }
  setLocalPort(port) {
    this.localPort = port;
  }
  readConfig() {
    const saved = this.store.getKv(CF_TUNNEL_CONFIG_KV);
    return {
      mode: saved?.mode ?? DEFAULT_CONFIG.mode,
      namedHostname: saved?.namedHostname ?? null,
      externalUrl: saved?.externalUrl ?? null,
      autoStart: saved?.autoStart ?? false,
      protocol: saved?.protocol ?? "auto"
    };
  }
  detectCloudflared() {
    const exeName = process.platform === "win32" ? "cloudflared.exe" : "cloudflared";
    const managed = NodePath8.join(this.dataDir, "bin", exeName);
    const candidates = [
      managed,
      findInPath(exeName),
      findInT3UserdataReadonly(exeName)
    ].filter((v) => Boolean(v));
    for (const candidate of candidates) {
      if (NodeFS7.existsSync(candidate)) {
        const version = readCommandVersion(candidate);
        if (version) {
          return { available: true, path: candidate, version };
        }
      }
    }
    return { available: false, path: null, version: null };
  }
  async installCloudflared() {
    const existing = this.detectCloudflared();
    if (existing.available && existing.path) {
      return { path: existing.path, version: existing.version };
    }
    const key = `${process.platform}-${process.arch}`;
    const asset = RELEASE_ASSETS[key];
    if (!asset) {
      throw new Error(`\u6682\u4E0D\u652F\u6301\u81EA\u52A8\u5B89\u88C5 ${key} \u67B6\u6784\u7684 cloudflared\uFF0C\u8BF7\u624B\u52A8\u5B89\u88C5\u3002`);
    }
    const binDir = NodePath8.join(this.dataDir, "bin");
    NodeFS7.mkdirSync(binDir, { recursive: true, mode: 448 });
    const exeName = process.platform === "win32" ? "cloudflared.exe" : "cloudflared";
    const targetPath = NodePath8.join(binDir, exeName);
    const res = await fetch(asset.url, { signal: AbortSignal.timeout(12e4) });
    if (!res.ok) {
      throw new Error(`\u4E0B\u8F7D cloudflared \u5931\u8D25 (HTTP ${res.status})`);
    }
    const bytes = Buffer.from(await res.arrayBuffer());
    const digest = NodeCrypto9.createHash("sha256").update(bytes).digest("hex");
    if (digest !== asset.sha256) {
      throw new Error(`cloudflared \u6821\u9A8C\u5931\u8D25 (SHA-256 mismatch: ${digest})`);
    }
    if (asset.archive === "tgz") {
      const tmpTgz = NodePath8.join(binDir, `cloudflared-${Date.now()}.tgz`);
      NodeFS7.writeFileSync(tmpTgz, bytes);
      try {
        NodeChildProcess3.execFileSync("tar", ["-xzf", tmpTgz, "-C", binDir], { timeout: 15e3 });
      } finally {
        try {
          NodeFS7.unlinkSync(tmpTgz);
        } catch {
        }
      }
    } else {
      NodeFS7.writeFileSync(targetPath, bytes);
    }
    if (process.platform !== "win32") {
      NodeFS7.chmodSync(targetPath, 493);
    }
    const version = readCommandVersion(targetPath);
    if (!version) {
      throw new Error("cloudflared \u4E0B\u8F7D\u5B8C\u6210\u4F46\u53EF\u6267\u884C\u9A8C\u8BC1\u5931\u8D25\u3002");
    }
    return { path: targetPath, version };
  }
  getStatus() {
    const cfg = this.readConfig();
    const detected = this.detectCloudflared();
    const hasNamedToken = Boolean(this.store.secrets.get(CF_TUNNEL_TOKEN_SECRET));
    const effectiveStatus = cfg.mode === "external" ? cfg.externalUrl ? "running" : "error" : this.runtime.status;
    const effectivePublicUrl = cfg.mode === "external" ? cfg.externalUrl : cfg.mode === "named" && !this.runtime.publicUrl && cfg.namedHostname ? this.runtime.status === "running" ? `https://${cfg.namedHostname}` : null : this.runtime.publicUrl;
    const deviceSlug = deriveDeviceSlug();
    const suggestedHostname = buildSuggestedHostname(deviceSlug);
    return {
      mode: cfg.mode,
      status: effectiveStatus,
      publicUrl: effectivePublicUrl,
      namedHostname: cfg.namedHostname,
      externalUrl: cfg.externalUrl,
      hasNamedToken,
      autoStart: cfg.autoStart,
      protocol: cfg.protocol,
      activeProtocol: this.runtime.activeProtocol,
      pid: this.runtime.pid,
      readyConnections: this.runtime.readyConnections,
      lastError: cfg.mode === "external" && !cfg.externalUrl ? "\u5916\u90E8\u96A7\u9053\u6A21\u5F0F\u9700\u8981\u586B\u5199\u516C\u7F51 HTTPS URL\u3002" : this.runtime.lastError,
      cloudflaredAvailable: detected.available,
      cloudflaredVersion: detected.version,
      cloudflaredPath: detected.path,
      deviceSlug,
      suggestedHostname
    };
  }
  async stopActiveProcess() {
    this.generation += 1;
    if (this.restartTimer) {
      clearTimeout(this.restartTimer);
      this.restartTimer = null;
    }
    if (this.metricsTimer) {
      clearInterval(this.metricsTimer);
      this.metricsTimer = null;
    }
    const active = this.child;
    this.child = null;
    if (active) {
      await new Promise((resolve7) => {
        let finished = false;
        const done = () => {
          if (finished) return;
          finished = true;
          resolve7();
        };
        const forceTimer = setTimeout(() => {
          try {
            active.kill("SIGKILL");
          } catch {
          }
          done();
        }, FORCE_KILL_AFTER_MS);
        active.once("exit", () => {
          clearTimeout(forceTimer);
          done();
        });
        try {
          active.kill("SIGTERM");
        } catch {
          clearTimeout(forceTimer);
          done();
        }
      });
    }
    this.runtime = {
      ...this.runtime,
      status: "stopped",
      publicUrl: null,
      activeProtocol: null,
      pid: null,
      readyConnections: null,
      metricsAddress: null
    };
  }
  async pollMetrics(metricsAddress, cfg) {
    try {
      const readyRes = await fetch(`http://${metricsAddress}/ready`, {
        signal: AbortSignal.timeout(3e3)
      });
      if (readyRes.ok) {
        const body = await readyRes.json();
        if (typeof body.readyConnections === "number") {
          this.runtime.readyConnections = body.readyConnections;
        }
      }
    } catch {
    }
    if (cfg.mode === "named" && !cfg.namedHostname) {
      try {
        const cfgRes = await fetch(`http://${metricsAddress}/config`, {
          signal: AbortSignal.timeout(3e3)
        });
        if (cfgRes.ok) {
          const data = await cfgRes.json();
          for (const rule of data.config?.ingress ?? []) {
            if (rule.hostname) {
              const normalized = normalizeHostname(rule.hostname);
              if (normalized) {
                this.runtime.publicUrl = `https://${normalized}`;
                break;
              }
            }
          }
        }
      } catch {
      }
    }
    if (this.runtime.readyConnections !== null && this.runtime.readyConnections > 0 && (cfg.mode === "named" || this.runtime.publicUrl !== null)) {
      this.runtime.status = "running";
    }
  }
  async launchOnce(cfg, gen) {
    if (cfg.mode === "off" || cfg.mode === "external") return;
    const token = cfg.mode === "named" ? this.store.secrets.get(CF_TUNNEL_TOKEN_SECRET) : null;
    if (cfg.mode === "named" && !token) {
      this.runtime.status = "error";
      this.runtime.lastError = "\u56FA\u5B9A\u57DF\u540D\u96A7\u9053\u6A21\u5F0F\u9700\u8981\u586B\u5199 Cloudflare Tunnel Token\u3002";
      throw new Error(this.runtime.lastError);
    }
    let detected = this.detectCloudflared();
    if (!detected.available || !detected.path) {
      const installed = await this.installCloudflared();
      detected = { available: true, path: installed.path, version: installed.version };
    }
    const exePath = detected.path;
    const useHttp2 = cfg.protocol === "http2" || cfg.protocol === "auto" && this.runtime.http2Fallback;
    const protocolArgs = cfg.protocol === "quic" ? ["--protocol", "quic"] : useHttp2 ? ["--protocol", "http2"] : [];
    const args = cfg.mode === "quick" ? [
      "tunnel",
      "--no-autoupdate",
      "--loglevel",
      "info",
      "--metrics",
      "127.0.0.1:0",
      ...protocolArgs,
      "--url",
      `http://127.0.0.1:${this.localPort}`
    ] : [
      "tunnel",
      "--no-autoupdate",
      "--loglevel",
      "info",
      "--metrics",
      "127.0.0.1:0",
      ...protocolArgs,
      "run"
    ];
    const startedAt = Date.now();
    const child = NodeChildProcess3.spawn(exePath, args, {
      stdio: ["ignore", "pipe", "pipe"],
      shell: false,
      env: {
        ...process.env,
        ...cfg.mode === "named" && token ? { TUNNEL_TOKEN: token } : {}
      }
    });
    this.child = child;
    this.runtime = {
      ...createInitialRuntime(),
      http2Fallback: this.runtime.http2Fallback,
      status: "starting",
      pid: child.pid ?? null,
      publicUrl: cfg.mode === "named" && cfg.namedHostname ? `https://${cfg.namedHostname}` : null
    };
    const handleChunk = (chunk) => {
      if (this.generation !== gen) return;
      const lines = chunk.toString("utf8").split(/\r?\n/);
      for (const line of lines) {
        if (!line) continue;
        const metricsMatch = METRICS_LINE_RE.exec(line);
        if (metricsMatch?.[1]) {
          this.runtime.metricsAddress = metricsMatch[1];
        }
        if (cfg.mode === "quick") {
          const urlMatch = QUICK_TUNNEL_URL_RE.exec(line);
          if (urlMatch?.[0]) {
            this.runtime.publicUrl = urlMatch[0];
            this.runtime.status = "running";
            this.runtime.lastError = null;
          }
        }
        const protoMatch = PROTOCOL_RE.exec(line);
        if (protoMatch?.[1]) {
          this.runtime.activeProtocol = protoMatch[1];
        }
        if (REGISTERED_RE.test(line) && (cfg.mode === "named" || this.runtime.publicUrl !== null)) {
          this.runtime.status = "running";
          this.runtime.lastError = null;
        }
        if (cfg.protocol === "auto" && QUIC_TIMEOUT_RE.test(line)) {
          this.runtime.http2Fallback = true;
        }
      }
    };
    child.stdout?.on("data", handleChunk);
    child.stderr?.on("data", handleChunk);
    this.metricsTimer = setInterval(() => {
      if (this.generation !== gen) return;
      if (this.runtime.metricsAddress) {
        void this.pollMetrics(this.runtime.metricsAddress, cfg);
      }
    }, READINESS_INTERVAL_MS);
    this.metricsTimer.unref();
    child.once("exit", (code) => {
      if (this.generation !== gen) return;
      if (this.metricsTimer) {
        clearInterval(this.metricsTimer);
        this.metricsTimer = null;
      }
      this.child = null;
      if (!this.desiredRunning) return;
      const latestCfg = this.readConfig();
      if (latestCfg.mode === "off" || latestCfg.mode === "external") return;
      const uptime = Date.now() - startedAt;
      const delayMs = uptime > 3e4 ? RESTART_BASE_MS : Math.min(RESTART_BASE_MS * 4, RESTART_MAX_MS);
      this.runtime.status = "error";
      this.runtime.pid = null;
      this.runtime.lastError = `cloudflared \u5F02\u5E38\u9000\u51FA (code ${code ?? -1})\uFF0C\u5C06\u5728 ${Math.round(delayMs / 1e3)}s \u540E\u81EA\u52A8\u91CD\u8FDE...`;
      this.restartTimer = setTimeout(() => {
        this.restartTimer = null;
        if (this.generation !== gen || !this.desiredRunning) return;
        const nextGen = ++this.generation;
        void this.launchOnce(this.readConfig(), nextGen).catch((err) => {
          this.runtime.status = "error";
          this.runtime.lastError = err instanceof Error ? err.message : String(err);
        });
      }, delayMs);
      this.restartTimer.unref();
    });
  }
  async configure(input) {
    const prev = this.readConfig();
    const nextConfig = {
      mode: input.mode,
      namedHostname: input.namedHostname !== void 0 ? normalizeHostname(input.namedHostname) : prev.namedHostname,
      externalUrl: input.externalUrl !== void 0 ? normalizeExternalUrl(input.externalUrl) : prev.externalUrl,
      autoStart: input.autoStart ?? prev.autoStart,
      protocol: input.protocol ?? prev.protocol
    };
    this.store.setKv(CF_TUNNEL_CONFIG_KV, nextConfig);
    if (input.namedToken !== void 0 && input.namedToken !== SECRET_MASK) {
      const trimmed = input.namedToken.trim();
      if (!trimmed) {
        this.store.secrets.remove(CF_TUNNEL_TOKEN_SECRET);
      } else {
        this.store.secrets.set(CF_TUNNEL_TOKEN_SECRET, trimmed);
      }
    }
    const wasRunning = this.child !== null;
    if (nextConfig.mode === "off" || nextConfig.mode === "external") {
      this.desiredRunning = false;
      await this.stopActiveProcess();
      this.runtime.lastError = null;
    } else if (wasRunning || nextConfig.autoStart) {
      this.desiredRunning = true;
      await this.stopActiveProcess();
      const gen = ++this.generation;
      await this.launchOnce(nextConfig, gen);
    }
    return this.getStatus();
  }
  async start() {
    const cfg = this.readConfig();
    if (cfg.mode === "off") {
      this.desiredRunning = false;
      await this.stopActiveProcess();
      return this.getStatus();
    }
    if (cfg.mode === "external") {
      this.desiredRunning = false;
      await this.stopActiveProcess();
      return this.getStatus();
    }
    this.desiredRunning = true;
    await this.stopActiveProcess();
    const gen = ++this.generation;
    await this.launchOnce(cfg, gen);
    return this.getStatus();
  }
  async stop() {
    this.desiredRunning = false;
    await this.stopActiveProcess();
    this.runtime.lastError = null;
    return this.getStatus();
  }
  async autoStartIfConfigured() {
    const cfg = this.readConfig();
    if (!cfg.autoStart || cfg.mode === "off" || cfg.mode === "external") return;
    try {
      await this.start();
    } catch (err) {
      this.runtime.status = "error";
      this.runtime.lastError = err instanceof Error ? err.message : String(err);
    }
  }
};

// src/cli.ts
var __dirname = NodePath9.dirname(NodeUrl2.fileURLToPath(import.meta.url));
var PROJECT_ROOT = NodePath9.resolve(__dirname, "..");
function defaultDataDir() {
  const env = process.env.T3_REINS_DATA_DIR?.trim();
  if (env) return NodePath9.resolve(env);
  return NodePath9.join(NodeOS5.homedir(), ".t3-reins");
}
function parseCliArgs(argv) {
  let port = Number(process.env.T3_REINS_PORT || 18789);
  let host = process.env.T3_REINS_HOST || "127.0.0.1";
  let dataDir = defaultDataDir();
  let t3Origin = process.env.T3_ORIGIN?.trim() || null;
  let t3Home = process.env.T3_HOME?.trim() || null;
  let noOpen = false;
  let mode = null;
  let hostname = null;
  let antigravityDir = null;
  let output = null;
  let projectsOnly = false;
  let archiveOnly = false;
  let dryRun = false;
  let once = false;
  let lang = null;
  const positionals = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--port" && argv[i + 1]) {
      port = Number(argv[++i]);
    } else if (arg === "--host" && argv[i + 1]) {
      host = argv[++i];
    } else if (arg === "--data-dir" && argv[i + 1]) {
      dataDir = NodePath9.resolve(argv[++i]);
    } else if (arg === "--t3-origin" && argv[i + 1]) {
      t3Origin = argv[++i];
    } else if (arg === "--t3-home" && argv[i + 1]) {
      t3Home = argv[++i];
    } else if (arg === "--mode" && argv[i + 1]) {
      mode = argv[++i];
    } else if (arg === "--hostname" && argv[i + 1]) {
      hostname = argv[++i];
    } else if (arg === "--antigravity-dir" && argv[i + 1]) {
      antigravityDir = NodePath9.resolve(argv[++i]);
    } else if (arg === "--output" && argv[i + 1]) {
      output = NodePath9.resolve(argv[++i]);
    } else if (arg === "--projects-only") {
      projectsOnly = true;
    } else if (arg === "--archive-only") {
      archiveOnly = true;
    } else if (arg === "--dry-run") {
      dryRun = true;
    } else if (arg === "--once") {
      once = true;
    } else if (arg === "--lang" && argv[i + 1]) {
      const next = argv[++i].trim().toLowerCase();
      if (next === "en" || next === "zh") lang = next;
    } else if (arg === "--no-open") {
      noOpen = true;
    } else {
      positionals.push(arg);
    }
  }
  return {
    port: Number.isFinite(port) && port >= 0 ? port : 18789,
    host,
    dataDir,
    t3Origin,
    t3Home,
    noOpen,
    mode,
    hostname,
    antigravityDir,
    output,
    projectsOnly,
    archiveOnly,
    dryRun,
    once,
    lang,
    positionals
  };
}
function printHelp() {
  console.log(`
T3 Reins \u2014 SuperAgent Control Plane & Multi-Channel Gateway for T3 Code (Tunnel + Access Key + Feishu/Webhook/Telegram/Slack)

\u7528\u6CD5:
  t3-reins                       \u667A\u80FD\u5165\u53E3\uFF1A\u540E\u53F0\u5DF2\u8FD0\u884C\u65F6\u76F4\u63A5\u6253\u5F00\u914D\u7F6E\u754C\u9762\uFF1B\u672A\u8FD0\u884C\u65F6\u542F\u52A8\u63A7\u5236\u9762
  t3-reins open                  \u5728\u6D4F\u89C8\u5668\u6253\u5F00 Web \u914D\u7F6E\u9762\u677F (http://127.0.0.1:18789/reins)
  t3-reins tui [\u9009\u9879]            \u6253\u5F00\u4EA4\u4E92\u5F0F\u7EC8\u7AEF TUI \u63A7\u5236\u53F0 (SSH / \u65E0\u6D4F\u89C8\u5668\u73AF\u5883\u9002\u7528\uFF0C\u652F\u6301 --once / --lang)
  t3-reins start [\u9009\u9879]          \u524D\u53F0\u542F\u52A8 SuperAgent \u63A7\u5236\u9762\u3001\u4EE3\u7406\u7F51\u5173\u4E0E\u591A\u6E20\u9053\u63A5\u5165\u5F15\u64CE (\u9ED8\u8BA4\u7AEF\u53E3 18789)
  t3-reins service install       \u5B89\u88C5\u7CFB\u7EDF\u7EA7\u5E38\u9A7B\u540E\u53F0\u670D\u52A1 (launchd/systemd/schtasks) \u5E76\u5B89\u88C5\u5168\u5C40 CLI
  t3-reins service status        \u67E5\u770B\u540E\u53F0\u5E38\u9A7B\u670D\u52A1\u8FD0\u884C\u72B6\u6001\u4E0E\u5168\u5C40\u547D\u4EE4\u8DEF\u5F84
  t3-reins service restart       \u91CD\u542F\u540E\u53F0\u5E38\u9A7B\u670D\u52A1
  t3-reins service uninstall     \u505C\u6B62\u5E76\u5378\u8F7D\u540E\u53F0\u5E38\u9A7B\u670D\u52A1
  t3-reins service logs          \u67E5\u770B\u5E38\u9A7B\u670D\u52A1\u6700\u8FD1\u65E5\u5FD7\u8F93\u51FA
  t3-reins pair <url-or-token>   \u4F7F\u7528\u672C\u5730 T3 Code \u914D\u5BF9\u94FE\u63A5\u5B8C\u6210\u7ED1\u5B9A
  t3-reins tunnel status         \u67E5\u770B Cloudflare \u96A7\u9053\u72B6\u6001
  t3-reins tunnel prompt         \u6253\u5370 Cloudflare Tunnel \u4E00\u952E AI \u914D\u7F6E\u6307\u4EE4
  t3-reins entry schemas|list    \u67E5\u770B\u63A5\u5165\u70B9 Schema \u6216\u5DF2\u914D\u7F6E\u7684\u63A5\u5165\u70B9
  t3-reins entry simulate <id> [text]  \u6F14\u7EC3\u98DE\u4E66\u8DEF\u7531\u4E0E Card 2.0 \u8F93\u51FA
  t3-reins migrate-antigravity   \u8FC1\u79FB Antigravity \u9879\u76EE\u5230 T3 Code \u5E76\u5F52\u6863\u5BF9\u8BDD\u5386\u53F2
  t3-reins doctor                \u68C0\u67E5 T3 Code \u8FDE\u63A5\u3001cloudflared \u4E0E\u63A5\u5165\u70B9\u5065\u5EB7\u5EA6

\u9009\u9879:
  --port <port>             \u672C\u5730\u76D1\u542C\u7AEF\u53E3 (\u9ED8\u8BA4 18789\uFF0C\u4F20 0 \u968F\u673A\u7AEF\u53E3)
  --t3-origin <url>         \u624B\u52A8\u6307\u5B9A\u672C\u5730 T3 Code \u5730\u5740 (\u9ED8\u8BA4\u8BFB\u53D6 ~/.t3/userdata/server-runtime.json)
  --t3-home <dir>           \u624B\u52A8\u6307\u5B9A T3 Code userdata \u76EE\u5F55 (\u4EC5\u53EA\u8BFB\u53D1\u73B0)
  --data-dir <dir>          T3 Reins \u72B6\u6001\u76EE\u5F55 (\u9ED8\u8BA4 ~/.t3-reins)
  --antigravity-dir <dir>   \u6307\u5B9A Antigravity \u6570\u636E\u76EE\u5F55 (\u9ED8\u8BA4 ~/.gemini/antigravity)
  --output <dir>            \u6307\u5B9A\u5386\u53F2\u5F52\u6863\u8F93\u51FA\u76EE\u5F55 (\u9ED8\u8BA4 ~/.t3-reins/antigravity-archive)
  --projects-only           \u4EC5\u8FC1\u79FB\u5DE5\u4F5C\u533A\u9879\u76EE\u5230 T3 Code\uFF0C\u4E0D\u5BFC\u51FA\u5386\u53F2\u5F52\u6863
  --archive-only            \u4EC5\u5BFC\u51FA Markdown \u5BF9\u8BDD\u5F52\u6863\uFF0C\u4E0D\u8FDE\u63A5 T3 Code \u521B\u5EFA\u9879\u76EE
  --dry-run                 \u4EC5\u9884\u6F14\u7EDF\u8BA1\uFF0C\u4E0D\u521B\u5EFA\u9879\u76EE\u4E5F\u4E0D\u5199\u5F52\u6863\u6587\u4EF6
  --once                    \u4EC5\u6253\u5370\u4E00\u6B21 TUI \u753B\u9762\u5FEB\u7167\u5E76\u9000\u51FA
  --lang <en|zh>            \u6307\u5B9A TUI \u8BED\u8A00 (en \u6216 zh)
  --no-open                 \u542F\u52A8\u65F6\u4E0D\u81EA\u52A8\u6253\u5F00\u6D4F\u89C8\u5668
`);
}
function isGraphicalSession() {
  if (process.env.T3_REINS_NO_OPEN === "1") return false;
  if (process.env.SSH_CONNECTION || process.env.SSH_TTY) return false;
  if (process.platform === "darwin" || process.platform === "win32") return true;
  if (process.platform === "linux") {
    return Boolean(process.env.DISPLAY || process.env.WAYLAND_DISPLAY);
  }
  return false;
}
async function probeRunningReins(origin) {
  try {
    const res = await fetch(`${origin}/api/reins/status`, {
      signal: AbortSignal.timeout(800)
    });
    if (!res.ok) return { ok: false, publicUrl: null };
    const data = await res.json();
    const pub = typeof data?.tunnel?.publicUrl === "string" ? data.tunnel.publicUrl : null;
    return { ok: true, publicUrl: pub };
  } catch {
    return { ok: false, publicUrl: null };
  }
}
async function launchTuiMode(opts) {
  const targetPort = opts.port || 18789;
  await runTui({
    host: opts.host,
    port: targetPort,
    once: opts.once,
    lang: opts.lang,
    startEmbedded: async () => {
      const dbPath = NodePath9.join(opts.dataDir, "state.sqlite");
      const store = new ReinsStore(dbPath, opts.dataDir);
      const t3Client = new T3RpcClient({
        store,
        explicitOrigin: opts.t3Origin,
        t3HomeDir: opts.t3Home
      });
      const tunnel = new CloudflareTunnelManager({
        store,
        dataDir: opts.dataDir,
        localPort: targetPort
      });
      const accessKey = new AccessKeyService(store);
      const entries = new EntryService(store, t3Client);
      const daemon = new DaemonServiceManager({
        projectRoot: PROJECT_ROOT,
        dataDir: opts.dataDir,
        defaultPort: targetPort,
        defaultHost: opts.host
      });
      const proxy = new ReinsProxyServer({
        host: opts.host,
        port: opts.port,
        t3Client,
        tunnel,
        accessKey,
        entries,
        daemon
      });
      const actualPort = await proxy.listen();
      await t3Client.start();
      await entries.start();
      await tunnel.autoStartIfConfigured();
      return {
        origin: `http://${opts.host}:${actualPort}`,
        stop: async () => {
          await tunnel.stop().catch(() => {
          });
          entries.stop();
          t3Client.stop();
          await proxy.close().catch(() => {
          });
          store.close();
        }
      };
    }
  });
}
function tryOpenBrowser(url) {
  if (process.platform === "darwin") {
    NodeChildProcess4.spawn("open", [url], { stdio: "ignore", detached: true }).unref();
  } else if (process.platform === "linux") {
    NodeChildProcess4.spawn("xdg-open", [url], { stdio: "ignore", detached: true }).unref();
  } else if (process.platform === "win32") {
    NodeChildProcess4.spawn("cmd", ["/c", "start", "", url], {
      stdio: "ignore",
      detached: true
    }).unref();
  }
}
async function main() {
  const opts = parseCliArgs(process.argv.slice(2));
  const rawCmd = opts.positionals[0];
  const isBare = !rawCmd;
  const cmd = rawCmd ?? "start";
  const subCmd = opts.positionals[1];
  const rest = opts.positionals.slice(2);
  if (cmd === "--help" || cmd === "-h" || cmd === "help") {
    printHelp();
    return;
  }
  if (cmd === "tui" || cmd === "ui") {
    await launchTuiMode(opts);
    return;
  }
  if (cmd === "open" || cmd === "web" || cmd === "panel" || cmd === "config") {
    const targetPort = opts.port || 18789;
    const origin = `http://${opts.host}:${targetPort}`;
    const controlUrl2 = `${origin}/reins`;
    const probe = await probeRunningReins(origin);
    if (!probe.ok) {
      console.error(`\u5C1A\u672A\u68C0\u6D4B\u5230\u8FD0\u884C\u4E2D\u7684 T3 Reins \u670D\u52A1 (${origin})\u3002`);
      console.error("\u53EF\u8FD0\u884C `t3-reins service install` \u5B89\u88C5\u540E\u53F0\u5E38\u9A7B\uFF0C\u6216\u8FD0\u884C `t3-reins start` / `t3-reins tui`\u3002");
      process.exitCode = 1;
      return;
    }
    console.log(`Web \u914D\u7F6E\u9762\u677F: ${controlUrl2}`);
    if (probe.publicUrl) {
      console.log(`\u516C\u7F51\u8FDC\u7A0B\u5165\u53E3: ${probe.publicUrl}/reins`);
    }
    console.log("\u7EC8\u7AEF\u914D\u7F6E\u9762\u677F: t3-reins tui");
    if (!opts.noOpen) {
      if (isGraphicalSession()) {
        tryOpenBrowser(controlUrl2);
      } else if (process.stdin.isTTY && process.stdout.isTTY) {
        await launchTuiMode(opts);
      }
    }
    return;
  }
  if (cmd === "start") {
    const targetPort = opts.port || 18789;
    const origin = `http://${opts.host}:${targetPort}`;
    const controlUrl2 = `${origin}/reins`;
    const probe = await probeRunningReins(origin);
    if (probe.ok) {
      if (isBare && !opts.noOpen && !isGraphicalSession() && process.stdin.isTTY && process.stdout.isTTY) {
        await launchTuiMode(opts);
        return;
      }
      console.log("T3 Reins \u5DF2\u5728\u540E\u53F0\u8FD0\u884C\uFF1A");
      console.log(`  Web \u914D\u7F6E\u9762\u677F: ${controlUrl2}`);
      if (probe.publicUrl) {
        console.log(`  \u516C\u7F51\u8FDC\u7A0B\u5165\u53E3: ${probe.publicUrl}/reins`);
      }
      console.log("  \u7EC8\u7AEF\u914D\u7F6E\u9762\u677F: t3-reins tui");
      if (!opts.noOpen && isGraphicalSession()) {
        tryOpenBrowser(controlUrl2);
      }
      return;
    }
  }
  const dbPath = NodePath9.join(opts.dataDir, "state.sqlite");
  const store = new ReinsStore(dbPath, opts.dataDir);
  const t3Client = new T3RpcClient({
    store,
    explicitOrigin: opts.t3Origin,
    t3HomeDir: opts.t3Home
  });
  const tunnel = new CloudflareTunnelManager({
    store,
    dataDir: opts.dataDir,
    localPort: opts.port || 18789
  });
  const accessKey = new AccessKeyService(store);
  const entries = new EntryService(store, t3Client);
  const daemon = new DaemonServiceManager({
    projectRoot: PROJECT_ROOT,
    dataDir: opts.dataDir,
    defaultPort: opts.port || 18789,
    defaultHost: opts.host
  });
  if (cmd === "service" || cmd === "daemon") {
    try {
      const action = subCmd || "status";
      if (action === "install") {
        const status = await daemon.install({
          port: opts.port || 18789,
          host: opts.host,
          t3Origin: opts.t3Origin,
          t3Home: opts.t3Home
        });
        console.log("\u2705 T3 Reins \u540E\u53F0\u5E38\u9A7B\u670D\u52A1\u5DF2\u5B89\u88C5\u5E76\u542F\u52A8:");
        console.log(JSON.stringify(status, null, 2));
      } else if (action === "uninstall" || action === "remove") {
        const status = await daemon.uninstall();
        console.log("\u5DF2\u5378\u8F7D T3 Reins \u540E\u53F0\u5E38\u9A7B\u670D\u52A1:");
        console.log(JSON.stringify(status, null, 2));
      } else if (action === "restart") {
        const status = await daemon.restart();
        console.log("\u5DF2\u91CD\u542F T3 Reins \u540E\u53F0\u5E38\u9A7B\u670D\u52A1:");
        console.log(JSON.stringify(status, null, 2));
      } else if (action === "logs") {
        const logs = daemon.readRecentLogs(80);
        console.log(`=== stdout (${logs.logOutPath}) ===
${logs.stdout || "(empty)"}`);
        console.log(`
=== stderr (${logs.logErrPath}) ===
${logs.stderr || "(empty)"}`);
      } else if (action === "status") {
        console.log(JSON.stringify(daemon.getStatus(), null, 2));
      } else {
        console.error("\u7528\u6CD5: t3-reins service status | install | restart | uninstall | logs");
        process.exitCode = 1;
      }
    } finally {
      store.close();
    }
    return;
  }
  if (cmd === "pair") {
    const rawInput = subCmd ?? "";
    if (!rawInput) {
      console.error("\u9519\u8BEF: \u8BF7\u63D0\u4F9B\u672C\u5730 T3 Code \u7684\u914D\u5BF9\u94FE\u63A5\u6216 Token\u3002");
      process.exitCode = 1;
      store.close();
      return;
    }
    try {
      const status = await t3Client.pair(rawInput, opts.t3Origin);
      console.log("\u914D\u5BF9\u6210\u529F:", JSON.stringify(status, null, 2));
    } finally {
      t3Client.stop();
      store.close();
    }
    return;
  }
  if (cmd === "tunnel") {
    if (subCmd === "prompt") {
      const mode = opts.mode === "quick" ? "quick" : "named";
      console.log(
        buildCloudflareAiPrompt({
          proxyPort: opts.port || 18789,
          hostname: opts.hostname || tunnel.getStatus().namedHostname,
          mode
        })
      );
      store.close();
      return;
    }
    console.log(JSON.stringify(tunnel.getStatus(), null, 2));
    store.close();
    return;
  }
  if (cmd === "entry") {
    if (subCmd === "schemas") {
      console.log(JSON.stringify(entries.listSchemas(), null, 2));
    } else if (subCmd === "list") {
      console.log(JSON.stringify(entries.list(), null, 2));
    } else if (subCmd === "simulate" && rest[0]) {
      const text = rest.slice(1).join(" ") || "/reins help";
      console.log(JSON.stringify(entries.simulate(rest[0], text), null, 2));
    } else {
      console.error("\u7528\u6CD5: t3-reins entry schemas | list | simulate <id> [text]");
      process.exitCode = 1;
    }
    store.close();
    return;
  }
  if (cmd === "migrate-antigravity") {
    try {
      if (!opts.archiveOnly) {
        await t3Client.start();
        await t3Client.waitForShellReady(1e4);
        const discovery2 = await t3Client.getDiscoveryStatus();
        if (!discovery2.connected || !discovery2.authenticated) {
          throw new Error(
            discovery2.lastError || "\u65E0\u6CD5\u8FDE\u63A5\u6216\u9274\u6743 T3 Code WS RPC\uFF0C\u8BF7\u786E\u8BA4\u672C\u5730 T3 Code \u6B63\u5728\u8FD0\u884C\u4E14\u5DF2\u5B8C\u6210\u914D\u5BF9\u3002"
          );
        }
      }
      const report = await migrateAntigravity({
        antigravityDir: opts.antigravityDir ?? void 0,
        outputDir: opts.output ?? void 0,
        dataDir: opts.dataDir,
        bridge: opts.archiveOnly ? null : t3Client,
        projectsOnly: opts.projectsOnly,
        archiveOnly: opts.archiveOnly,
        dryRun: opts.dryRun
      });
      console.log(JSON.stringify(report, null, 2));
      if (report.errors.length > 0) {
        process.exitCode = 1;
      }
    } catch (err) {
      console.error("Antigravity \u8FC1\u79FB\u5931\u8D25:", err instanceof Error ? err.message : String(err));
      process.exitCode = 1;
    } finally {
      t3Client.stop();
      store.close();
    }
    return;
  }
  if (cmd === "doctor") {
    await t3Client.start();
    const discovery2 = await t3Client.getDiscoveryStatus();
    console.log(
      JSON.stringify(
        {
          dataDir: opts.dataDir,
          t3Code: discovery2,
          tunnel: tunnel.getStatus(),
          accessKey: accessKey.getStatus(),
          entries: entries.list().map((e) => ({ id: e.id, kind: e.kind, name: e.name, enabled: e.enabled }))
        },
        null,
        2
      )
    );
    t3Client.stop();
    store.close();
    return;
  }
  if (cmd !== "start") {
    console.error(`\u672A\u77E5\u5B50\u547D\u4EE4: ${cmd}`);
    printHelp();
    store.close();
    process.exitCode = 1;
    return;
  }
  const proxy = new ReinsProxyServer({
    host: opts.host,
    port: opts.port,
    t3Client,
    tunnel,
    accessKey,
    entries,
    daemon
  });
  const actualPort = await proxy.listen();
  await t3Client.start();
  await entries.start();
  await tunnel.autoStartIfConfigured();
  const controlUrl = `http://${opts.host}:${actualPort}/reins`;
  const discovery = await t3Client.getDiscoveryStatus();
  console.log("");
  console.log("\u{1F9ED} T3 Reins SuperAgent \u63A7\u5236\u9762\u5DF2\u542F\u52A8");
  console.log(`   \u63A7\u5236\u9762\u677F: ${controlUrl}`);
  console.log(`   \u4EE3\u7406\u5165\u53E3: http://${opts.host}:${actualPort}/`);
  console.log(
    `   T3 Code:  ${discovery.effectiveOrigin ? `${discovery.effectiveOrigin} (${discovery.connected ? "\u5DF2\u8FDE\u63A5 WS RPC" : "\u7B49\u5F85\u914D\u5BF9"})` : "\u6682\u672A\u68C0\u6D4B\u5230\u8FD0\u884C\u5B9E\u4F8B\uFF08\u53EF\u968F\u65F6\u5728\u63A7\u5236\u9762\u677F\u7ED1\u5B9A\uFF09"}`
  );
  console.log(`   \u6570\u636E\u76EE\u5F55: ${opts.dataDir}`);
  console.log("");
  if (!opts.noOpen && process.stdout.isTTY) {
    tryOpenBrowser(controlUrl);
  }
  let shuttingDown = false;
  const shutdown = async () => {
    if (shuttingDown) return;
    shuttingDown = true;
    await tunnel.stop().catch(() => {
    });
    entries.stop();
    t3Client.stop();
    await proxy.close().catch(() => {
    });
    store.close();
    process.exit(0);
  };
  process.on("SIGINT", () => void shutdown());
  process.on("SIGTERM", () => void shutdown());
}
main().catch((err) => {
  console.error("t3-reins fatal error:", err);
  process.exit(1);
});
