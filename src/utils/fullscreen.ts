import { isNative } from './capacitor';

export const fullscreen = {
  async isFullscreen(): Promise<boolean> {
    if (isNative) {
      // For native mobile, we'll use a state-based approach
      // since fullscreen API is not available in the same way
      return false; // You can implement native fullscreen if needed
    } else {
      return !!document.fullscreenElement;
    }
  },

  async requestFullscreen(element: HTMLElement): Promise<void> {
    if (isNative) {
      // For native mobile, you might want to use Capacitor plugins
      // or handle video playback differently
      console.log('Native fullscreen not implemented');
      return;
    }

    if (element.requestFullscreen) {
      await element.requestFullscreen();
    } else if ((element as any).webkitRequestFullscreen) {
      await (element as any).webkitRequestFullscreen();
    } else if ((element as any).msRequestFullscreen) {
      await (element as any).msRequestFullscreen();
    }
  },

  async exitFullscreen(): Promise<void> {
    if (isNative) {
      // Handle native exit fullscreen if needed
      console.log('Native exit fullscreen not implemented');
      return;
    }

    if (document.fullscreenElement) {
      await document.exitFullscreen();
    }
  },

  addEventListener(event: string, handler: EventListener): void {
    if (!isNative) {
      document.addEventListener(event, handler);
    }
  },

  removeEventListener(event: string, handler: EventListener): void {
    if (!isNative) {
      document.removeEventListener(event, handler);
    }
  }
};
