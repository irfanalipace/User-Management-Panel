import React, { useEffect, useMemo, useState } from 'react';
import {
  Layout, Button, Modal, Form, Input, Select, notification,
  Tooltip, Tag, Space, ConfigProvider, Row, Col
} from 'antd';
import { AgGridReact } from 'ag-grid-react';
import { ModuleRegistry } from 'ag-grid-community';
import { ClientSideRowModelModule } from 'ag-grid-community';

import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';

import { useUserStore } from '@/entities/user/userStore';
import dayjs from 'dayjs';

const { Header, Content } = Layout;
const { Option } = Select;

ModuleRegistry.registerModules([ClientSideRowModelModule]);

const UserListPage: React.FC = () => {
  const [isModalVisible, setModalVisible] = useState(false);
  const [isDeleteVisible, setDeleteVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [form] = Form.useForm();

  const {
    users = [],
    fetchUsers,
    addUser,
    updateUser,
    deleteUser
  } = useUserStore();

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAddUser = () => {
    setSelectedUser(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    form.setFieldsValue(user);
    setModalVisible(true);
  };

  const handleDelete = (user: User) => {
    setSelectedUser(user);
    setDeleteVisible(true);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      if (selectedUser) {
        await updateUser(selectedUser.id, values);
        notification.success({ message: 'User updated successfully' });
      } else {
        await addUser(values);
        notification.success({ message: 'User added successfully' });
      }
      setModalVisible(false);
    } catch (error) {
      console.error(error);
    }
  };

  const confirmDelete = async () => {
    if (selectedUser) {
      await deleteUser(selectedUser.id);
      notification.success({ message: 'User deleted successfully' });
      setDeleteVisible(false);
    }
  };

  const columnDefs = useMemo(() => [
    { headerName: 'ID', field: 'id', width: 150 },
    { headerName: 'Name', field: 'name', sortable: true, filter: true },
    { headerName: 'Email', field: 'email', filter: true },
    {
      headerName: 'Role',
      field: 'role',
      cellRenderer: (params: any) => (
        <Select
          value={params.value}
          onChange={(val) => updateUser(params.data.id, { role: val })}
          bordered={false}
          style={{ width: 120 }}
        >
          <Option value="admin">Admin</Option>
          <Option value="user">User</Option>
          <Option value="moderator">Moderator</Option>
        </Select>
      )
    },
    {
      headerName: 'Status',
      field: 'status',
      cellRenderer: (params: any) => {
        const colors: Record<string, string> = {
          active: 'green',
          banned: 'red',
          pending: 'gold'
        };
        return <Tag color={colors[params.value] || 'default'}>{params.value}</Tag>;
      }
    },
    {
      headerName: 'Created At',
      field: 'createdAt',
      sortable: true,
      cellRenderer: (params: any) => (
        <Tooltip title={params.value}>
          {dayjs(params.value).format('DD.MM.YYYY, HH:mm')}
        </Tooltip>
      )
    },
    {
      headerName: 'Actions',
      field: 'actions',
      cellRenderer: (params: any) => (
        <Space>
          <Button type="link" onClick={() => handleEdit(params.data)}>Edit</Button>
          <Button type="link" danger onClick={() => handleDelete(params.data)}>Delete</Button>
        </Space>
      )
    }
  ], [updateUser]);

  const rowData = useMemo(() => users, [users]);
console.log('Number of users:', users.length);
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1890ff',
          borderRadius: 6,
        }
      }}
    >
      <Layout style={{ minHeight: '100vh', background: '#f0f2f5' }}>
        <Header style={{
          background: 'linear-gradient(to right, #1890ff, #40a9ff)',
          color: '#fff',
          fontSize: '20px',
          fontWeight: 'bold',
          padding: '0 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span>User Management</span>
          <Button type="primary" onClick={handleAddUser} size="middle">Add User</Button>
        </Header>

       <Content style={{ padding: '24px' }}>
  <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', padding: '0 16px' }}>
    <Row gutter={[24, 24]}>
      <Col xs={24}>
        <div style={{ width: '100%', overflowX: 'auto' }}>
          <div className="ag-theme-alpine" style={{ width: '100%', minWidth: 600 }}>
            <AgGridReact
              rowData={rowData}
              columnDefs={columnDefs}
              pagination={true}
              paginationPageSize={2}
              domLayout="autoHeight"
              animateRows={true}
               suppressPaginationPanel={false}
            />
          </div>
        </div>
      </Col>
    </Row>
  </div>
</Content>


        {/* Add/Edit Modal */}
        <Modal
          title={selectedUser ? 'Edit User' : 'Add User'}
          open={isModalVisible}
          onCancel={() => setModalVisible(false)}
          onOk={handleSave}
          okText="Save"
          cancelText="Cancel"
          destroyOnClose
        >
          <Form form={form} layout="vertical">
            <Form.Item name="name" label="Name" rules={[{ required: true }]}>
              <Input placeholder="Enter full name" />
            </Form.Item>
            <Form.Item
              name="email"
              label="Email"
              rules={[{ required: true, type: 'email' }]}
            >
              <Input placeholder="Enter email address" />
            </Form.Item>
            <Form.Item name="role" label="Role" rules={[{ required: true }]}>
              <Select placeholder="Select role">
                <Option value="admin">Admin</Option>
                <Option value="user">User</Option>
                <Option value="moderator">Moderator</Option>
              </Select>
            </Form.Item>
            <Form.Item name="status" label="Status" rules={[{ required: true }]}>
              <Select placeholder="Select status">
                <Option value="active">Active</Option>
                <Option value="banned">Banned</Option>
                <Option value="pending">Pending</Option>
              </Select>
            </Form.Item>
          </Form>
        </Modal>

        {/* Delete Confirmation Modal */}
        <Modal
          title="Confirm Delete"
          open={isDeleteVisible}
          onCancel={() => setDeleteVisible(false)}
          onOk={confirmDelete}
          okText="Delete"
          okButtonProps={{ danger: true }}
        >
          Are you sure you want to delete <strong>{selectedUser?.name}</strong>?
        </Modal>
      </Layout>
    </ConfigProvider>
  );
};

export default UserListPage;
