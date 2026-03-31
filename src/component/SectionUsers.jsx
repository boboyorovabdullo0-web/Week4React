import axios from "axios";
import React, {
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import { Button, Input, Modal, Table } from "antd";
import { Link } from "react-router";
import info from "../assets/info.png";

const url = "http://37.27.29.18:8001/api/to-dos";
const urlImg = "http://37.27.29.18:8001/images";
const urlCompleted = "http://37.27.29.18:8001/completed";

function SectionUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const [isModalDeleteOpen, setIsModalDeleteOpen] = useState(false);
  const [isModalAddOpen, setIsModalAddOpen] = useState(false);
  const [isModalEditOpen, setIsModalEditOpen] = useState(false);

  const [idUser, setIdUser] = useState(null);
  const [editUserData, setEditUserData] = useState({});


  const getUsers = useCallback(async () => {
    try {
      const { data } = await axios.get(url);
      setUsers(data.data);
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  const handleDelete = useCallback(async () => {
    try {
      await axios.delete(`${url}?id=${idUser}`);
      getUsers();
    } catch (error) {
      console.error(error);
    }
    setIsModalDeleteOpen(false);
  }, [idUser, getUsers]);

  const handleStatusToggle = useCallback(
    async (id) => {
      try {
        await axios.put(`${urlCompleted}?id=${id}`);
        getUsers();
      } catch (error) {
        console.error(error);
      }
    },
    [getUsers]
  );

  const addUser = useCallback(
    async (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);

      formData.append("Name", e.target.name.value);
      formData.append("Description", e.target.description.value);

      if (e.target.image.files[0]) {
        formData.append("images", e.target.image.files[0]);
      }

      try {
        await axios.post(url, formData);
        getUsers();
        setIsModalAddOpen(false);
        e.target.reset();
      } catch (error) {
        console.error(error);
      }
    },
    [getUsers]
  );

  const editUser = useCallback(
    async (e) => {
      e.preventDefault();

      let EditUser = {
        ...editUserData,
        name: e.target.name.value,
        description: e.target.description.value,
      };

      try {
        await axios.put(`${url}?id=${editUserData.id}`, EditUser);
        getUsers();
        setIsModalEditOpen(false);
      } catch (error) {
        console.error(error);
      }
    },
    [editUserData, getUsers]
  );

  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [users, search]);

  const columns = useMemo(
    () => [
      {
        title: "Image",
        render: (_, user) =>
          user.images.slice(0, 1).map((img) => (
            <img
              key={img.id}
              src={`${urlImg}/${img.imageName}`}
              width={60}
            />
          )),
      },
      { title: "Name", dataIndex: "name" },
      { title: "Description", dataIndex: "description" },
      {
        title: "Status",
        render: (_, user) => (
          <div className="flex items-center gap-2">
            <span
              className={
                user.isCompleted ? "text-green-500" : "text-red-500"
              }
            >
              {user.isCompleted ? "Completed" : "Not Completed"}
            </span>

            <Button
              onClick={() => handleStatusToggle(user.id)}
              className={`${
                user.isCompleted ? "bg-green-500" : "bg-red-500"
              } text-white`}
            >
              {user.isCompleted ? "on" : "off"}
            </Button>
          </div>
        ),
      },
      {
        title: "Actions",
        render: (_, user) => (
          <div className="flex gap-2">
            <Button
              danger
              onClick={() => {
                setIdUser(user.id);
                setIsModalDeleteOpen(true);
              }}
            >
              Delete
            </Button>

            <Button
              onClick={() => {
                setEditUserData(user);
                setIsModalEditOpen(true);
              }}
            >
              Edit
            </Button>

            <Link to={`/about/${user.id}`}>
              <img src={info} width={30} />
            </Link>
          </div>
        ),
      },
    ],
    [handleStatusToggle]
  );

  return (
    <section className="p-6">
      <Input
        placeholder="search..."
        className="mb-4"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Button
        onClick={() => setIsModalAddOpen(true)}
        className="bg-blue-500 text-white mb-4"
      >
        + Add User
      </Button>
      <Table
        dataSource={filteredUsers}
        columns={columns}
        rowKey="id"
      />

      <Modal
        title="Delete"
        open={isModalDeleteOpen}
        onOk={handleDelete}
        onCancel={() => setIsModalDeleteOpen(false)}
      >
        Delete User?
      </Modal>

      <Modal
        title="Add User"
        open={isModalAddOpen}
        onCancel={() => setIsModalAddOpen(false)}
        footer={null}
      >
        <form onSubmit={addUser} className="flex flex-col gap-2">
          <Input name="name" placeholder="Name" />
          <Input name="description" placeholder="Description" />
          <input type="file" name="image" />
          <Button htmlType="submit">Add</Button>
        </form>
      </Modal>

      <Modal
        title="Edit User"
        open={isModalEditOpen}
        onCancel={() => setIsModalEditOpen(false)}
        footer={null}
      >
        <form onSubmit={editUser} className="flex flex-col gap-2">
          <Input
            name="name"
            defaultValue={editUserData.name}
            required
          />
          <Input
            name="description"
            defaultValue={editUserData.description}
            required
          />
          <Button htmlType="submit">Save</Button>
        </form>
      </Modal>
    </section>
  );
}

export default SectionUsers;