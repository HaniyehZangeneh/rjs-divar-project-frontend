import { sendOtp } from "../../services/auth";
import { toast } from "react-toastify";

import styles from "./SendOtp.module.css";

function SendOtpForm({ mobile, setMobile, setStep }) {
  const submitHandler = async (event) => {
    event.preventDefault();

    const phoneNumber = /^(?:\+98|0098|0)?9\d{9}$/;

    if (!mobile) {
      toast.error("لطفاً شماره موبایل را وارد کنید.", {
        position: "top-center",
      });
      return;
    }

    if (!phoneNumber.test(mobile)) {
      toast.error(
        "شماره موبایل واردشده معتبر نیست. لطفاً یک شماره صحیح وارد کنید.",
        {
          position: "top-center",
        }
      );
      return;
    }

    const { response, error } = await sendOtp(mobile);
    console.log("Send Otp Request : ", { response, error });

    if (response) {
      setStep(2);
    }
    if (error) {
      if (!navigator.onLine) {
        toast.warning("اتصال به اینترنت برقرار نیست.", {
          position: "top-center",
        });
        return;
      }

      if (
        error.message === "Network Error" ||
        error.code === "ERR_NETWORK" ||
        error.response?.data?.message?.includes("ENOTFOUND")
      ) {
        toast.warning("سرور در دسترس نیست .", {
          position: "top-center",
        });
        return;
      }

      const status = error.response?.status;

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
      <p>ورود به حساب کاربری</p>
      <span>
        برای استفاده از امکانات دیوار , لطفا شماره موبایل خود را وارد کنید . کد
        تایید به این شماره پیامک خواهد شد.
      </span>
      <label htmlFor="input">شماره موبایل خود را وارد کنید</label>
      <input
        type="text"
        id="input"
        placeholder="شماره موبایل"
        value={mobile}
        onChange={(event) => setMobile(event.target.value)}
      />
      <button className={styles.button} type="submit">
        ارسال کد تایید
      </button>
    </form>
  );
}

export default SendOtpForm;
