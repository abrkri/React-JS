import { useParams } from "react-router-dom";
import type { Champ } from "../types/C";
import { useState } from "react";
import apiClient from "../api/apiClient";
import { toast } from "react-toastify";
import { Button } from "react-bootstrap";

type PutChamp = {
  name: string;
  role: string;
  lane: string;
  difficulty: number;
  blue_essence: number;
  damage_type: string;
  images: string[];
  description: string;
};

const PutChamp = () => {
  const { id } = useParams();
  const [champ, useChamp] = useState<Champ>({
    name: "",
    role: "",
    lane: "",
    difficulty: 0,
    blue_essence: 0,
    damage_type: "",
    images: [],
    description: "",
  });

  const submit = () => {
    apiClient.get(`/champions/${id}`).then((response) => {
      useChamp(response.data);
    });
    const newChamp: PutChamp = {
      name: champ.name,
      role: champ.role,
      lane: champ.lane,
      difficulty: champ.difficulty,
      blue_essence: champ.blue_essence,
      damage_type: champ.damage_type,
      images: champ.images,
      description: champ.description,
    };
    apiClient.put(`/champions/${id}`, newChamp).then(() => {
      toast.success("Champion updated successfully!");
    });
  };
  return (
    <>
      <h1 style={{ textAlign: "center" }}>puttolj baba</h1>
      <hr />
      <div>
        <input
          type="text"
          placeholder="Name"
          value={champ.name}
          onChange={(e) => useChamp({ ...champ, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="Role"
          value={champ.role}
          onChange={(e) => useChamp({ ...champ, role: e.target.value })}
        />
        <input
          type="text"
          placeholder="Lane"
          value={champ.lane}
          onChange={(e) => useChamp({ ...champ, lane: e.target.value })}
        />
        <input
          type="number"
          placeholder="Difficulty"
          value={champ.difficulty}
          onChange={(e) =>
            useChamp({ ...champ, difficulty: Number(e.target.value) })
          }
        />
        <input
          type="number"
          placeholder="Blue Essence"
          value={champ.blue_essence}
          onChange={(e) =>
            useChamp({ ...champ, blue_essence: Number(e.target.value) })
          }
        />
        <input
          type="text"
          placeholder="Damage Type"
          value={champ.damage_type}
          onChange={(e) => useChamp({ ...champ, damage_type: e.target.value })}
        />
        <Button variant="success" />
      </div>
    </>
  );
};

export default PutChamp;
