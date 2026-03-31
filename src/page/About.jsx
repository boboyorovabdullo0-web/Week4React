import axios from "axios";
import React, { useRef, useEffect, useState } from "react";
import { useParams } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/zoom";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Zoom, Navigation, Pagination } from "swiper/modules";
import { Button, Modal } from "antd";

function About() {
  let { id } = useParams();
  let url = "http://37.27.29.18:8001/api/to-dos";
  let urlImg = "http://37.27.29.18:8001/images";
  let [user, setUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteImg, setDeleteImg] = useState(false);
  const [idImg, setIdImg] = useState(null);
  const showModal = () => {
    setIsModalOpen(true);
  };

  const showModalDelete = (id) => {
    setIdImg(id);
    setDeleteImg(true);
  };
  const Deleteimg = async () => {
    try {
      await axios.delete(`${url}/images/${idImg}`);
      await getUser();
      setDeleteImg(false);
    } catch (error) {
      console.error(error);
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  async function getUser() {
    try {
      const { data } = await axios.get(`${url}/${id}`);
      setUser(data.data);
      console.log(data.data);
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {
    getUser();
  }, []);
  if (!user) {
    return <h1>Loading...</h1>;
  }

  async function handleAddImage(e) {
    e.preventDefault();
    const files = e.target.image.files;
    if (!files.length) return;

    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append("images", files[i]);
    }

    try {
      await axios.post(`${url}/${id}/images`,formData);
      await getUser(); 
      setIsModalOpen(false);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="flex flex-col sm:flex-row sm:w-[1490px] justify-start gap-[100px]  m-auto">
      <div className="w-[500px] h-[500px]">
        <Swiper
          style={{
            "--swiper-navigation-color": "#fff",
            "--swiper-pagination-color": "#fff",
          }}
          zoom={true}
          navigation={true}
          pagination={{
            clickable: true,
          }}
          modules={[Zoom, Navigation, Pagination]}
          className="mySwiper"
        >
          {user.images.map((img, index) => (
            <SwiperSlide key={index}>
              <Button onClick={ () => showModalDelete(img.id) }>-</Button>
              <img src={`${urlImg}/${img.imageName}`} alt="" width={700} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div>
        <h1>
          <span className="text-lg font-bold">Name:</span>
          {user.name}
        </h1>
        <p>
          <span className="text-lg font-bold">Description:</span>
          {user.description}
        </p>
        <Button
          variant="solid"
          color="blue"
          onClick={showModal}
          className="bg-blue-500 text-white"
        >
          ADD IMG
        </Button>
      </div>
       <Modal
        title="Basic Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={deleteImg}
        onOk={Deleteimg}
        onCancel={handleCancel}
      >
        <p className="text-lg">Are you sure you want to delete this image?</p>
      </Modal>
      <Modal
        title="Basic Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
      >
        <form className="flex flex-col gap-[20px]" onSubmit={handleAddImage}>
          <input type="file" name="image" multiple />
        <Button htmlType="submit" variant="solid" color="blue">
          Save
        </Button>
        </form>
      </Modal>
    </div>
  );
}
export default About;
