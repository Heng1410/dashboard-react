import { useEffect, useState } from "react";
import { Button, Flex, FloatButton, Space, Table, Tag } from "antd";
const { Column, ColumnGroup } = Table;
import { db } from "../firebase"; // Adjust the path as necessary
import { collection, getDocs } from "firebase/firestore";
import { doc, setDoc, deleteDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const ProjectComponent = () => {
  const navigate = useNavigate();
  const [dataSource, setDataSource] = useState([]);
  const [loading, setLoading] = useState(true);
  const handleNavigate = async () => {
    navigate("/portfolio");
  };
  const fetchData = async () => {
    const querySnapshot = await getDocs(collection(db, "projects"));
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
  const createData = async () => {
    await setDoc(doc(db, "projects", `${Math.random()}`), {
      title: "wownow",
      des: "the app is about wownow",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3uK748zofvon14QpY8OzoQGUnToEyLK6snw&s",
    });
    setLoading(true);
    fetchData();
  };

  const deleteData = async (id) => {
    await deleteDoc(doc(db, "projects", id));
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
              alt="projects"
              style={{
                width: 80,
                height: 80,
                objectFit: "cover",
                borderRadius: 8,
              }}
            />
          )}
        />
        <Column title="Des" dataIndex="des" key="des" />

        <Column
          title="Action"
          key="action"
          render={(_, record) => (
            <Space>
              <Button type="primary">Edit</Button>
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
      <Button
        onClick={createData}
        className="mb-2 flex-row justify-content-end align-content-end"
      >
        Add
      </Button>
    </>
  );
};
export default ProjectComponent;
