import { useParams } from "react-router-dom";
import type { Pizza } from "../types/Pizza";
import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import { toast } from "react-toastify";
import { Button } from "react-bootstrap";

type putPizza = {
  nev: string;
  leiras: string;
  ar: number;
  imageUrl: string;
};

const PutPizza = () => {
  const { id } = useParams();
  const [pizza, setPizza] = useState<Pizza>({
    nev: "",
    leiras: "",
    ar: 0,
    imageUrl: "",
  });

  useEffect(() => {
    apiClient.get(`/pizzak/${id}`).then((res) => {
      setPizza(res.data);
    });
  }, [id]);

  const put = () => {
    const newPizza: putPizza = {
      nev: pizza.nev,
      leiras: pizza.leiras,
      ar: pizza.ar,
      imageUrl: pizza.imageUrl,
    };
    apiClient.put(`/pizzak/${id}`, newPizza).then(() => {
      toast.success("Sikeres módosítás!");
    });
  };

  return (
    <>
      <h2 style={{ textAlign: "center", margin: "auto", padding: "20px" }}>
        Putolj baba
      </h2>
      <div
        style={{
          width: "50%",
          margin: "auto",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <input
          type="text"
          value={pizza.nev}
          onChange={(e) => setPizza({ ...pizza, nev: e.target.value })}
        />
        <input
          type="text"
          value={pizza.leiras}
          onChange={(e) => setPizza({ ...pizza, leiras: e.target.value })}
        />
        <input
          type="number"
          value={pizza.ar}
          onChange={(e) => setPizza({ ...pizza, ar: Number(e.target.value) })}
        />
        <input
          type="text"
          value={pizza.imageUrl}
          onChange={(e) => setPizza({ ...pizza, imageUrl: e.target.value })}
        />
        <Button onClick={put} variant="success" style={{ width: "100%" }}>
          Módosítás
        </Button>
      </div>
    </>
  );
};

export default PutPizza;
