type Target = HTMLCanvasElement | OffscreenCanvas;
type Context = object;
type Surface = object | null;

/** The parts of Skia's web build that ask the browser for WebGL. */
interface Kit {
  GetWebGLContext(canvas: Target, options?: object): number;
  MakeWebGLContext(handle: number): Context | null;
  deleteContext(handle: number): void;
  MakeOnScreenGLSurface(context: Context, ...rest: unknown[]): Surface;
  MakeRenderTarget(context: Context, ...rest: unknown[]): Surface;
  MakeSWCanvasSurface(canvas: Target): Surface;
  MakeSurface(width: number, height: number): Surface;
}

/** The most pixels one canvas is given. */
const most = 80_000;

/**
 * Lets the previews draw without WebGL. Browsers refuse it after a graphics
 * crash, on some machines, and when too many pages use it at once. Skia then
 * draws on the processor, so a preview is never a black screen.
 */
export function allowSoftwareSkia() {
  const kit = (globalThis as unknown as { CanvasKit: Kit }).CanvasKit;
  const targets = new Map<number, Target>();
  const holds = new WeakMap<object, Target>();
  // Real handles are small numbers.
  let last = 1_000_000;

  const { GetWebGLContext, MakeWebGLContext, MakeOnScreenGLSurface, MakeRenderTarget } = kit;
  const deleteContext = kit.deleteContext;

  kit.GetWebGLContext = (canvas, options) => {
    let handle = 0;
    try {
      handle = GetWebGLContext.call(kit, canvas, options);
    } catch {}
    if (handle) return handle;
    // Fewer pixels keep the drawing quick enough to move. A full screen gets the fewest.
    const area = 'clientWidth' in canvas ? canvas.clientWidth * canvas.clientHeight : 0;
    const ratio = Math.min(1, Math.sqrt(most / Math.max(area, 1)), window.devicePixelRatio);
    Object.defineProperty(window, 'devicePixelRatio', { configurable: true, value: ratio });
    last += 1;
    targets.set(last, canvas);
    return last;
  };

  kit.MakeWebGLContext = (handle) => {
    const target = targets.get(handle);
    if (!target) return handle > 1_000_000 ? null : MakeWebGLContext.call(kit, handle);
    const context = { delete() {}, releaseResourcesAndAbandonContext() {} };
    holds.set(context, target);
    return context;
  };

  kit.deleteContext = (handle) => {
    if (!targets.delete(handle) && handle < 1_000_000) deleteContext.call(kit, handle);
  };

  kit.MakeOnScreenGLSurface = (context, ...rest) => {
    const target = holds.get(context);
    return target
      ? kit.MakeSWCanvasSurface(target)
      : MakeOnScreenGLSurface.call(kit, context, ...rest);
  };

  kit.MakeRenderTarget = (context, ...rest) =>
    holds.has(context)
      ? kit.MakeSurface(rest[0] as number, rest[1] as number)
      : MakeRenderTarget.call(kit, context, ...rest);
}
