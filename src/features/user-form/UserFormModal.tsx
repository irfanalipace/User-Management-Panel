import { Modal, Form, Input, Select } from "antd";
import { Role, Status, User } from "@/entities/user/userTypes";

interface Props {
  visible: boolean;
  onCancel: () => void;
  onSubmit: (values: any) => void;
  initialValues?: Partial<User>;
}

export const UserFormModal = ({
  visible,
  onCancel,
  onSubmit,
  initialValues,
}: Props) => {
  const [form] = Form.useForm();

  return (
    <Modal
      open={visible}
      title={initialValues ? "Edit User" : "Add User"}
      onCancel={onCancel}
      onOk={() => {
        form.validateFields().then(onSubmit);
      }}
    >
      <Form form={form} layout="vertical" initialValues={initialValues}>
        <Form.Item name="name" label="Name" rules={[{ required: true }]}>
          {" "}
          <Input />{" "}
        </Form.Item>
        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true, type: "email" }]}
        >
          {" "}
          <Input />{" "}
        </Form.Item>
        <Form.Item name="role" label="Role" rules={[{ required: true }]}>
          {" "}
          <Select>
            <Select.Option value="admin">Admin</Select.Option>
            <Select.Option value="user">User</Select.Option>
            <Select.Option value="moderator">Moderator</Select.Option>
          </Select>{" "}
        </Form.Item>
        <Form.Item name="status" label="Status" rules={[{ required: true }]}>
          {" "}
          <Select>
            <Select.Option value="active">Active</Select.Option>
            <Select.Option value="banned">Banned</Select.Option>
            <Select.Option value="pending">Pending</Select.Option>
          </Select>{" "}
        </Form.Item>
      </Form>
    </Modal>
  );
};
