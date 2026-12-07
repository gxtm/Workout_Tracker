import { invoke } from '@tauri-apps/api/core';

export function useTauriCommands() {
  return { invoke };
}