import React, { useEffect, useState } from "react";
import { Button, Flex, FloatButton, Space, Table, Tag } from "antd";
const { Column, ColumnGroup } = Table;
import { collection, getDocs } from "firebase/firestore";
import { doc, setDoc, deleteDoc } from "firebase/firestore";
import { Modal, Form, Input, InputNumber, Select } from "antd";
import { db } from "../../firebase";

export default function SocialMediaComponent() {
  const [dataSource, setDataSource] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const fetchData = async () => {
    const querySnapshot = await getDocs(collection(db, "social_media"));
    const list = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setDataSource(list);
    setLoading(false);
    console.log("list", list);
  };
  useEffect(() => {
    fetchData();
  }, []);
  const createData = async (values) => {
    try {
      await setDoc(doc(db, "social_media", `${Math.random()}`), {
        title: values.title,
        image: values.image,
        link: values.link,
        createdAt: new Date(),
      });
      form.resetFields();
      setOpen(false);
      fetchData();
    } catch (error) {
      console.log(error);
    }
  };
  const openEditModal = (record) => {
    setIsEdit(true);
    setCurrentId(record.id);
    setOpen(true);

    form.setFieldsValue({
      title: record.title,
      image: record.image,
      link: record.link,
    });
  };
  const updateData = async (values) => {
    try {
      await setDoc(
        doc(db, "social_media", currentId),
        {
          title: values.title,
          image: values.image,
          link: values.link,
        },
        { merge: true } // 🔥 important
      );

      form.resetFields();
      setOpen(false);
      setIsEdit(false);
      setCurrentId(null);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };
  const deleteData = async (id) => {
    await deleteDoc(doc(db, "social_media", id));
    fetchData();
  };
  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border"></div>
        <p>Loading...</p>
      </div>
    );
  }
  return (
    <>
      <Table dataSource={dataSource} rowKey="id">
        <Column
          title="Image"
          dataIndex="image"
          key="image"
          render={(imageUrl) => (
            <img
              src={imageUrl}
              alt={"Avatar"}
              style={{
                width: 80,
                height: 80,
                objectFit: "cover",
                borderRadius: 8,
              }}
            />
          )}
        />
        <Column title="Name" dataIndex="title" key="title" />
        <Column title="Link" dataIndex="link" key="link" />
        <Column
          title="Action"
          key="action"
          render={(_, record) => (
            <Space size="middle">
              <Button
                type="primary"
                onClick={() => {
                  openEditModal(record);
                }}
              >
                Edit
              </Button>
              <Button onClick={() => deleteData(record.id)}>Delete</Button>
            </Space>
          )}
        />
      </Table>
      <Modal
        title={isEdit ? "Edit User" : "Add New User"}
        open={open}
        onCancel={() => {
          setOpen(false);
          setIsEdit(false);
          setCurrentId(null);
          form.resetFields();
        }}
        onOk={() => form.submit()}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={isEdit ? updateData : createData}
        >
          <Form.Item name="title" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="link" label="Link">
            <Input />
          </Form.Item>

          <Form.Item name="image" label="Image URL">
            <Input />
          </Form.Item>
        </Form>
      </Modal>

      <Space className="mb-2">
        <Button
          type="primary"
          onClick={() => {
            setIsEdit(false); // ✅ reset
            setCurrentId(null); // ✅ reset
            form.resetFields(); // ✅ clear old data
            setOpen(true);
          }}
        >
          Add
        </Button>
      </Space>
    </>
  );
}
