import { useEffect } from "react";
import { checkOtp } from "../../services/auth";
import styles from "./CheckOtp.module.css";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { sendCookie } from "../../utils/cookie";
import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../../services/user";

function CheckOtpForm({ setStep, setCode, code, mobile }) {
  const { refetch } = useQuery({
    queryKey: ["get-profile"],
    queryFn: getProfile,
  });
  const navigate = useNavigate();

  useEffect(() => {
    toast.success("کد تایید با موفقیت برای شما ارسال گردید", {
      position: "top-center",
    });
  }, []);

  const submitHandler = async (event) => {
    event.preventDefault();

    if (!code) {
      toast.error("لطفا کد تایید را وارد کنید", {
        position: "top-center",
      });
      return;
    }

    if (code.length !== 5) {
      toast.error("کد تایید صحیح نمی باشد", {
        position: "top-center",
      });
      return;
    }

    const { response, error } = await checkOtp(mobile, code);
    console.log("Check Otp Request:", { response, error });

    if (response && response.status === 200) {
      sendCookie(response.data);
      navigate("/");
      refetch();
      return;
    }

    if (error) {
      const status = error.response?.status;

      if (error.response.status === 401) {
        toast.error("کد تایید صحیح نمی باشد", {
          position: "top-center",
        });
        return;
      }

      if (error.message === "Network Error" || error.code === "ERR_NETWORK") {
        toast.warning("سرور در دسترس نیست .", {
          position: "top-center",
        });
        return;
      }

      if (status === 404) {
        toast.error("مشکلی در ارتباط با سرور رخ داده است.", {
          position: "top-center",
        });
        return;
      }

      if (status >= 500) {
        toast.error("مشکلی در سرور رخ داده است. لطفاً دوباره تلاش کنید.", {
          position: "top-center",
        });
        return;
      }

      toast.error(error.response.data.message || "درخواست نامعتبر است.", {
        position: "top-center",
      });
    }
  };

  return (
    <form onSubmit={submitHandler} className={styles.form}>
      <p>تایید کد اس ام اس شده</p>
      <span>
        لطفا کد پیامک شده به شماره
        <span> {mobile} </span>را وارد کنید.
      </span>
      <label htmlFor="input">کد تایید را وارد کنید</label>
      <input
        type="text"
        placeholder="کد تایید"
        value={code}
        onChange={(event) => setCode(event.target.value)}
      />

      <button type="submit" className={styles.button}>
        ورود
      </button>
      <button onClick={() => setStep(1)} className={styles.backHomeButton}>
        تغییر شماره موبایل
      </button>
    </form>
  );
}

export default CheckOtpForm;
