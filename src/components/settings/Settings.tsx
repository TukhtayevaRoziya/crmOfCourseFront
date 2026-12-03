import React, { useState, useEffect } from "react";
import { BsThreeDots } from "react-icons/bs";
import { BiMap, BiPhone, BiSave } from "react-icons/bi";
import { AiOutlineMail } from "react-icons/ai";

import api from "../../utility/api";
import useWindowSize from "../../utility/hooks";

import styles from "./Settings.module.css";

type DataType = {
  name: string;
  surname: string;
  place: string;
  tel: string;
  email: string;
};

// type ResType = {
//   data: DataType;
// };

const Settings = () => {
  const [data, setData] = useState<DataType>({
    name: "string;",
    surname: "string;",
    place: "string;",
    tel: "+12 345 6789 0",
    email: "jordan@mail.com",
  });

  const [str, setStr] = useState("");
  const [place, setPlace] = useState("");
  const [tel, setTel] = useState("");
  const [email, setEmail] = useState("");

  const [show, setShow] = useState(false);
  const { width } = useWindowSize()

useEffect(() => {
  api.get("/").then((res) => {
    const admin = res.data[0];

    setData(admin);
    setStr(admin.name + " " + admin.surname);
    setPlace(admin.place);
    setTel(admin.tel);
    setEmail(admin.email);
  });
}, [show]);

const nameParts = str.trim().split(/\s+/);

const data3 = {
  name: nameParts[0] || "",
  surname: nameParts.slice(1).join(" "),
  place,
  tel,
  email,
};
  
const edit = async () => {
  try {
    const res = await api.put("/settings", data3);

    setData(res.data);
    setShow(false);
  } catch (error: any) {
    console.log("ERROR:", error.response?.data || error.message);
  }
};

  return (
    <div className={styles.body}>
      <div className={styles.img_back}>
        <div />
      </div>

      {show ? (
        <BiSave className={styles.dot} onClick={edit} />
      ) : (
        <BsThreeDots className={styles.dot} onClick={() => setShow(true)} />
      )}

      <div className={styles.block}>
        <div className={`${styles.first_b} ${styles.one}` }>
          {!show ? (
            <h1>
              {data.name} {data.surname}
            </h1>
          ) : (
            <input
              value={str}
              onChange={(e) => setStr(e.target.value)}
              placeholder="Fullname..."
            />
          )}
          <p>Admin</p>
          {!show ? (
            <h2>
              <BiMap /> {place}
            </h2>
          ) : (
            <input
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              placeholder="Place..."
            />
          )}
        </div>
        <div className={`${styles.first_b} ${styles.second_b} ${styles.two}`}>
          <h3>Phone</h3>
          <div>
            <h4>
              <BiPhone />
            </h4>
            {!show ? (
              <h5>{tel}</h5>
            ) : (
              <input
                value={tel}
                onChange={(e) => setTel(e.target.value)}
                placeholder="Phone number..."
              />
            )}
          </div>
        </div>
        <div className={`${styles.first_b} ${styles.second_b} ${styles.three}`}>
          <h3>Email</h3>
          <div>
            <h4>
              <AiOutlineMail />
            </h4>
            {!show ? (
              <h5>{width > 880 || width < 430  ? email?.length > 15 ? email.slice(0, 15) + '...' : email : email}</h5>
            ) : (
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email..."
              />
            )}
          </div>
          <div></div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
