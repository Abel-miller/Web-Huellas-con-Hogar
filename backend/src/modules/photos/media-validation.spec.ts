import { BadRequestException } from '@nestjs/common';
import {
  MAX_PHOTO_BYTES,
  MAX_VIDEO_BYTES,
  detectMediaSignature,
  validateUploadedMedia,
  type UploadedMediaFile,
} from './media-validation.js';

function fakeFile(buffer: Buffer, size = buffer.length, mimetype = 'application/octet-stream'): UploadedMediaFile {
  return { originalname: 'test.bin', mimetype, size, buffer };
}

describe('media-validation', () => {
  it('detecta fotos JPEG, PNG y WebP por magic bytes', () => {
    const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10]);
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]);
    const webp = Buffer.from('RIFF\x24\x00\x00\x00WEBP', 'binary');

    expect(detectMediaSignature(jpeg)).toEqual({ type: 'PHOTO', mimeType: 'image/jpeg', extension: 'jpg' });
    expect(detectMediaSignature(png)).toEqual({ type: 'PHOTO', mimeType: 'image/png', extension: 'png' });
    expect(detectMediaSignature(webp)).toEqual({ type: 'PHOTO', mimeType: 'image/webp', extension: 'webp' });
  });

  it('detecta videos MP4, WebM y MOV por magic bytes', () => {
    const mp4 = Buffer.from([0x00, 0x00, 0x00, 0x18, ...Buffer.from('ftypisom')]);
    const mov = Buffer.from([0x00, 0x00, 0x00, 0x14, ...Buffer.from('ftypqt  ')]);
    const webm = Buffer.from([0x1a, 0x45, 0xdf, 0xa3, 0x9f, 0x42]);

    expect(detectMediaSignature(mp4)).toEqual({ type: 'VIDEO', mimeType: 'video/mp4', extension: 'mp4' });
    expect(detectMediaSignature(mov)).toEqual({ type: 'VIDEO', mimeType: 'video/quicktime', extension: 'mov' });
    expect(detectMediaSignature(webm)).toEqual({ type: 'VIDEO', mimeType: 'video/webm', extension: 'webm' });
  });

  it('rechaza SVG, HTML, texto renombrado a .jpg y buffers truncados', () => {
    const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>');
    const text = Buffer.from('no soy una imagen');
    const truncated = Buffer.from([0xff, 0xd8]);

    expect(detectMediaSignature(svg)).toBeNull();
    expect(detectMediaSignature(text)).toBeNull();
    expect(detectMediaSignature(truncated)).toBeNull();
    expect(() => validateUploadedMedia(fakeFile(svg, svg.length, 'image/jpeg'))).toThrow(BadRequestException);
  });

  it('rechaza archivo faltante o vacío', () => {
    expect(() => validateUploadedMedia(undefined)).toThrow(BadRequestException);
    expect(() => validateUploadedMedia(fakeFile(Buffer.alloc(0)))).toThrow(BadRequestException);
  });

  it('aplica los límites de peso por tipo (10 MiB foto, 50 MiB video)', () => {
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const mp4 = Buffer.from([0x00, 0x00, 0x00, 0x18, ...Buffer.from('ftypmp42')]);

    expect(() => validateUploadedMedia(fakeFile(png, MAX_PHOTO_BYTES + 1))).toThrow(BadRequestException);
    expect(() => validateUploadedMedia(fakeFile(mp4, MAX_VIDEO_BYTES + 1))).toThrow(BadRequestException);
    expect(validateUploadedMedia(fakeFile(png, MAX_PHOTO_BYTES)).type).toBe('PHOTO');
    expect(validateUploadedMedia(fakeFile(mp4, MAX_VIDEO_BYTES)).type).toBe('VIDEO');
  });
});
