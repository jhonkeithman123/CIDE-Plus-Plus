export type MessageBoxType = "info" | "success" | "warning" | "error";

export interface MessageBox {
  type: MessageBoxType;
  title: string;
  message: string;

  actions?: Array<{
    label: string;
    onPress: () => void;
    style?: "default" | "cancel" | "destructive";
  }>;
}
