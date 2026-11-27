import { Button, Col, Form, FormControl, Row } from "react-bootstrap";
import type { Pizza } from "../types/Pizza";
import apiClient from "../api/apiClient";
import { toast } from "react-toastify";

const AddPizza = () => {
  const addPizza = () => {
    var blotty = new FormData(
      document.getElementById("addPizzaForm")! as HTMLFormElement,
    );
    const newPizza: Pizza = Object.fromEntries(
      blotty.entries(),
    ) as unknown as Pizza;
    apiClient
      .post("/pizzak", newPizza)
      .then(() => {
        toast.success("Sikeres hozzáadás!");
      })
      .catch(() =>
        toast.error("Hiba történt a pizza hozzáadásakor!", {
          autoClose: false,
        }),
      );
  };

  return (
    <div>
      <Row style={{ margin: "auto", padding: "20px" }}>
        <Col>
          <h2 style={{ textAlign: "center" }}>Pizza hozzáadása</h2>
          <Form
            id="addPizzaForm"
            style={{ width: "50%", margin: "auto", padding: "20px" }}
            onSubmit={() => {
              addPizza();
            }}
          >
            <FormControl
              name="nev"
              placeholder="Pizza neve"
              required
              type="text"
              style={{ marginBottom: "10px", width: "100%" }}
            />
            <FormControl
              name="leiras"
              placeholder="Pizza leírása"
              required
              type="text"
              style={{ marginBottom: "10px", width: "100%" }}
            />
            <FormControl
              name="ar"
              placeholder="Pizza ára"
              type="number"
              required
              style={{ marginBottom: "10px", width: "100%" }}
            />
            <FormControl
              name="imageUrl"
              placeholder="Pizza kép URL"
              required
              type="text"
              style={{ marginBottom: "10px", width: "100%" }}
            />
            <Button type="submit" variant="success" style={{ width: "100%" }}>
              Új pizza hozzáadása
            </Button>
          </Form>
        </Col>
      </Row>
    </div>
  );
};

export default AddPizza;
