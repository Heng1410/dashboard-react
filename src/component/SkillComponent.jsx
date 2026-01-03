import { useEffect, useState } from "react";
import { Button, Flex, FloatButton, Space, Table, Tag } from "antd";
const { Column, ColumnGroup } = Table;
import { db } from "../firebase"; // Adjust the path as necessary
import { collection, getDocs } from "firebase/firestore";
import { doc, setDoc, deleteDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { Modal, Form, Input, InputNumber } from "antd";

const SkillComponent = () => {
  const navigate = useNavigate();
  const [dataSource, setDataSource] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [isEdit, setIsEdit] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const fetchData = async () => {
    const querySnapshot = await getDocs(collection(db, "skills"));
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
    await setDoc(doc(db, "skills", `${Math.random()}`), {
      title: values.title,
      image: values.image,
      createdAt: new Date(),
    });
    form.resetFields();
    setOpen(false);
    fetchData();
  };
  const openEditModal = (record) => {
    setIsEdit(true);
    setCurrentId(record.id);
    setOpen(true);
    form.setFieldsValue({
      title: record.title,
      image: record.image,
    });
  };
  const updateData = async (values) => {
    await setDoc(
      doc(db, "skills", currentId),
      {
        title: values.title,
        image: values.image,
      },
      { merge: true }
    );
    form.resetFields();
    setOpen(false);
    setIsEdit(false);
    setCurrentId(null);
    fetchData();
  };

  const deleteData = async (id) => {
    await deleteDoc(doc(db, "skills", id));
    setLoading(true);
    fetchData();
  };

  console.log("dataSource", dataSource);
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
        <Column title="Skills" dataIndex="title" key="title" />
        <Column
          title="Image"
          dataIndex="image"
          key="image"
          render={(imageUrl) => (
            <img
              src={imageUrl}
              alt="Skill"
              style={{
                width: 80,
                height: 80,
                objectFit: "cover",
                borderRadius: 8,
              }}
            />
          )}
        />

        <Column
          title="Action"
          key="action"
          render={(_, record) => (
            <Space>
              <Button type="primary" onClick={() => openEditModal(record)}>
                Edit
              </Button>
              <Button danger onClick={() => deleteData(record.id)}>
                Delete
              </Button>
            </Space>
          )}
        />

        {/* <Column title="Address" dataIndex="address" key="address" /> */}
        {/* <Column
      title="Tags"
      dataIndex="tags"
      key="tags"
      render={(tags) => (
        <Flex gap="small" align="center" wrap>
          {tags.map((tag) => {
            let color = tag.length > 5 ? "geekblue" : "green";
            if (tag === "loser") {
              color = "volcano";
            }
            return (
              <Tag color={color} key={tag}>
                {tag.toUpperCase()}
              </Tag>
            );
          })}
        </Flex>
      )} */}
        {/* /> */}
        {/* <Column
      title="Action"
      key="action"
      render={(_, record) => (
        <Space size="middle">
          <a>Invite {record.lastName}</a>
          <a>Delete</a>
        </Space>
      )}
    /> */}
      </Table>
      <Modal
        title={isEdit ? "Edit Skill" : "Add Skill"}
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
          <Form.Item name="title" label="Title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item
            name="image"
            label="Image URL"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Modal>
      <Button
        onClick={() => {
          setIsEdit(false); // ✅ reset
          setCurrentId(null); // ✅ reset
          form.resetFields(); // ✅ clear old data
          setOpen(true);
        }}
        className="mb-2 flex-row justify-content-end align-content-end"
      >
        Add
      </Button>
    </>
  );
};
export default SkillComponent;
