export interface PbHeader {
  readonly key: string;
  readonly value: string;
}

export interface PbFrame {
  readonly seqId: bigint;
  readonly logId: bigint;
  readonly service: number;
  readonly method: number;
  readonly headers: ReadonlyArray<PbHeader>;
  readonly payloadEncoding: string;
  readonly payloadType: string;
  readonly payload: Uint8Array;
  readonly logIdNew: string;
}

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function encodeVarint(value: bigint): Uint8Array {
  let v = value & 0xffff_ffff_ffff_ffffn;
  const bytes: number[] = [];
  while (v >= 0x80n) {
    bytes.push(Number(v & 0x7fn) | 0x80);
    v >>= 7n;
  }
  bytes.push(Number(v));
  return Uint8Array.from(bytes);
}

function encodeTag(fieldNum: number, wireType: number): Uint8Array {
  return encodeVarint(BigInt((fieldNum << 3) | wireType));
}

function encodeLengthDelimited(fieldNum: number, data: Uint8Array): Uint8Array {
  const tag = encodeTag(fieldNum, 2);
  const len = encodeVarint(BigInt(data.length));
  const out = new Uint8Array(tag.length + len.length + data.length);
  out.set(tag, 0);
  out.set(len, tag.length);
  out.set(data, tag.length + len.length);
  return out;
}

function encodeString(fieldNum: number, value: string): Uint8Array {
  return encodeLengthDelimited(fieldNum, textEncoder.encode(value));
}

function encodeHeader(header: PbHeader): Uint8Array {
  const parts: Uint8Array[] = [];
  if (header.key.length > 0) parts.push(encodeString(1, header.key));
  if (header.value.length > 0) parts.push(encodeString(2, header.value));
  return concatBytes(parts);
}

function concatBytes(chunks: ReadonlyArray<Uint8Array>): Uint8Array {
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

export function marshalPbFrame(frame: Partial<PbFrame>): Uint8Array {
  const chunks: Uint8Array[] = [];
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

function readVarint(
  buf: Uint8Array,
  start: number,
): { readonly value: bigint; readonly next: number } {
  let result = 0n;
  let shift = 0n;
  let pos = start;
  while (pos < buf.length && shift < 70n) {
    const byte = buf[pos]!;
    pos += 1;
    result |= BigInt(byte & 0x7f) << shift;
    if ((byte & 0x80) === 0) {
      return { value: result, next: pos };
    }
    shift += 7n;
  }
  throw new Error("Invalid protobuf varint");
}

function skipField(buf: Uint8Array, pos: number, wireType: number): number {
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

function unmarshalHeader(buf: Uint8Array): PbHeader {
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

export function unmarshalPbFrame(buf: Uint8Array): PbFrame {
  let seqId = 0n;
  let logId = 0n;
  let service = 0;
  let method = 0;
  const headers: PbHeader[] = [];
  let payloadEncoding = "";
  let payloadType = "";
  let payload: Uint8Array = new Uint8Array(0);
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
    logIdNew,
  };
}

export function frameHeader(frame: PbFrame, key: string): string {
  return frame.headers.find((h) => h.key === key)?.value ?? "";
}
