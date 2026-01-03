import { useEffect, useState } from "react";
import { Button, Flex, FloatButton, Space, Table, Tag } from "antd";
const { Column, ColumnGroup } = Table;
import { db } from "../firebase"; 
import { collection, getDocs } from "firebase/firestore";
import { doc, setDoc, deleteDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { Modal, Form, Input, InputNumber, Select } from "antd";

const TableUser = () => {
  const [dataSource, setDataSource] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  const handleNavigate = async () => {
    window.open("/portfolio", "_blank"); // Opens in a new tab
  };
  const fetchData = async () => {
    const querySnapshot = await getDocs(collection(db, "users"));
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
  // createData;
  const createData = async (values) => {
    try {
      await setDoc(doc(db, "users", `${Math.random()}`), {
        name: values.name,
        age: values.age,
        email: values.email,
        image: values.image,
        quote: values.quote,
        skill: values.skill,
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
      name: record.name,
      age: record.age,
      email: record.email,
      skill: record.skill, // array
      quote: record.quote,
      image: record.image,
    });
  };
  const updateData = async (values) => {
    try {
      await setDoc(
        doc(db, "users", currentId),
        {
          name: values.name,
          age: values.age,
          email: values.email,
          quote: values.quote,
          image: values.image,
          skill: values.skill,
          updatedAt: new Date(),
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
    await deleteDoc(doc(db, "users", id));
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
        <Column title="First Name" dataIndex="name" key="names" />
        <Column title="Age" dataIndex="age" key="age" />
        <Column title="Email" dataIndex="email" key="email" />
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
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="age" label="Age" rules={[{ required: true }]}>
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, type: "email" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item name="quote" label="Quote">
            <Input />
          </Form.Item>

          <Form.Item
            name="skill"
            label="Skill"
            rules={[
              { required: true, message: "Please add at least one skill" },
            ]}
          >
            <Select
              mode="tags"
              placeholder="Type skill and press Enter"
              style={{ width: "100%" }}
            />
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

        <Button onClick={handleNavigate}>Go to Portfolio</Button>
      </Space>
    </>
  );
};
export default TableUser;
