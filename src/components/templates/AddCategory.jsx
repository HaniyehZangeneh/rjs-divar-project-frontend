import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { createCategory } from "../../services/category";
import styles from "./AddCategory.module.css";

function AddCategory() {
  const queryClinet = useQueryClient();
  const [form, setForm] = useState({
    name: "",
    slug: "",
    icon: "",
  });
  const { mutate, data, isPending, error } = useMutation({
    mutationFn: createCategory,
    onSuccess: () => {
      queryClinet.invalidateQueries(["get-category"]);
    },
  });
  console.log("Create Category", { data, isPending, error });

  const changeHandler = (event) => {
    setForm((form) => ({ ...form, [event.target.name]: event.target.value }));
  };

  const submitHandler = (event) => {
    event.preventDefault();
    if (!form.name || !form.slug || !form.icon) {
      return;
    }
    mutate(form);
    console.log(form);
  };

  return (
    <form
      onChange={changeHandler}
      onSubmit={submitHandler}
      className={styles.form}
    >
      <h3>دسته بندی جدید</h3>
      {data?.error && (
        <>
          {data.error?.status === 409 && <p>دسته بندی تکراری می باشد</p>}
          {data.error && data.error?.status !== 409 && (
            <p>مشکلی پیش آمده است</p>
          )}
        </>
      )}
      {data?.response?.status === 201 && <p>دسته بندی با موفقیت ایجاد شد</p>}

      <label htmlFor="name">اسم دسته بندی</label>
      <input type="text" name="name" id="name" />
      <label htmlFor="slug">اسلاگ</label>
      <input type="text" name="slug" id="slug" />
      <label htmlFor="icon">آیکون</label>
      <input type="text" name="icon" id="icon" />
      <button className={styles.createCategoryButton} disabled={isPending}>
        ایجاد
      </button>
    </form>
  );
}

export default AddCategory;
