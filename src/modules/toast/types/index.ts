export interface ToastMessage {
  type: 'success' | 'error';
  message: string;
  visible: boolean;
}
