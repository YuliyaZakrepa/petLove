import { Link } from "react-router-dom";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import axios from "axios";
import { removePet } from "../../api/pet";
import Icon from "../Icon/Icon";
import css from "./PetsBlock.module.css";

export default function PetsBlock() {
  const { data: user } = useCurrentUser();
  const queryClient = useQueryClient();
  const { mutate: remove, isPending } = useMutation({
    mutationFn: removePet,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["currentUser"] }),
    onError: (error) => {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : undefined;
      toast.error(message ?? "Failed to remove pet");
    },
  });

  return (
    <div>
      <div className={css.header}>
        <h2>My pets</h2>
        <Link to="/add-pet" className={css.addBtn}>
          Add pet <Icon name="icon-plus" size={18} />
        </Link>
      </div>

      <ul className={css.list}>
        {user?.pets?.map((pet) => (
          <li key={pet._id} className={css.card}>
            <img src={pet.imgURL} alt={pet.name} className={css.photo} />
            <div>
              <h3>{pet.title}</h3>
              <dl className={css.info}>
                <div>
                  <dt>Name</dt>
                  <dd>{pet.name}</dd>
                </div>
                <div>
                  <dt>Birthday</dt>
                  <dd>{pet.birthday.split("-").reverse().join(".")}</dd>
                </div>
                <div>
                  <dt>Sex</dt>
                  <dd>{pet.sex}</dd>
                </div>
                <div>
                  <dt>Species</dt>
                  <dd>{pet.species}</dd>
                </div>
              </dl>
            </div>
            <button
              type="button"
              className={css.removeBtn}
              onClick={() => remove(pet._id)}
              disabled={isPending}
              aria-label={`Remove ${pet.name}`}
            >
              <Icon name="icon-trash" size={18} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
