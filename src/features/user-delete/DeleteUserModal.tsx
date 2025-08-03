import { Modal } from "antd";
import { User } from "@/entities/user/userTypes";

interface Props {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  user: User | null;
}

export const DeleteUserModal = ({
  visible,
  onCancel,
  onConfirm,
  user,
}: Props) => (
  <Modal
    title="Confirm Delete"
    open={visible}
    onCancel={onCancel}
    onOk={onConfirm}
    okText="Delete"
    okButtonProps={{ danger: true }}
  >
    Are you sure you want to delete <strong>{user?.name}</strong>?
  </Modal>
);
