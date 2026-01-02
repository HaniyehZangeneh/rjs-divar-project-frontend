import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getCategory } from "../../services/category";
import { useState } from "react";
import { getCookie } from "../../utils/cookie";
import { toast } from "react-toastify";
import styles from "./AddPost.module.css";
import axios from "axios";

function AddPost() {
  const queryClinet = useQueryClient();

  const [form, setForm] = useState({
    title: "",
    content: "",
    amount: "",
    city: "",
    category: "",
    images: "",
  });

  const { data, isPending } = useQuery({
    queryKey: ["get-category"],
    queryFn: getCategory,
  });

  const changeHandler = (event) => {
    if (event.target.name !== "images") {
      setForm((form) => ({ ...form, [event.target.name]: event.target.value }));
    } else {
      setForm((form) => ({
        ...form,
        [event.target.name]: event.target.files[0],
      }));
    }
  };
  const addHandler = (event) => {
    event.preventDefault();

    const formData = new FormData();
    for (const i in form) {
      formData.append(i, form[i]);
    }

    const accessToken = getCookie("accessToken");

    axios
      .post(`${import.meta.env.VITE_BASE_URL}/post/create`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `bearer ${accessToken}`,
        },
      })
      .then((res) => {
        toast.success(res?.data.message, {
          position: "top-center",
        });
        queryClinet.invalidateQueries(["get-posts"]);
      })
      .catch((error) => {
        toast.error("مشکلی پیش آمده است", {
          position: "top-center",
        });
      });
  };

  return (
    <form onChange={changeHandler} className={styles.form}>
      <h3>افزودن آگهی</h3>
      <label htmlFor="title">عنوان</label>
      <input type="text" name="title" id="title" />
      <label htmlFor="content">توضیحات</label>
      <textarea name="content" id="content" />
      <label htmlFor="amount">قیمت</label>
      <input type="number" name="amount" id="amount" />
      <label htmlFor="city">شهر</label>
      <input type="text" name="city" id="city" />
      <label htmlFor="category">دسته بندی</label>
      <select name="category" id="category">
        {data?.response?.data.map((i) => (
          <option value={i._id} key={i._id}>
            {i.name}
          </option>
        ))}
      </select>
      <label htmlFor="images">عکس</label>
      <input type="file" name="images" id="images" />
      <button
        disabled={isPending}
        className={styles.addPostButton}
        onClick={addHandler}
      >
        ایجاد
      </button>
    </form>
  );
}

export default AddPost;
