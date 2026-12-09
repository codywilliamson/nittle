import "@testing-library/jest-dom/vitest";

// jsdom lacks Blob.stream (shiki's inlined wasm decompresses through it)
if (typeof Blob.prototype.stream !== "function") {
  Blob.prototype.stream = function stream(this: Blob) {
    const blob = this;
    return new ReadableStream({
      async start(controller) {
        controller.enqueue(new Uint8Array(await blob.arrayBuffer()));
        controller.close();
      },
    }) as ReturnType<Blob["stream"]>;
  };
}

// jsdom lacks the Web Animations API that svelte transitions call: finish at once
if (typeof Element.prototype.animate !== "function") {
  Element.prototype.animate = function animate() {
    const animation = {
      onfinish: null as null | (() => void),
      cancel() {},
      finish() {},
      currentTime: 0,
      play() {},
      pause() {},
    };
    queueMicrotask(() => animation.onfinish?.());
    return animation as unknown as Animation;
  };
}
