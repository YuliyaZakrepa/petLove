import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../../api/auth";
import { clearToken } from "../../api/api";
import Modal from "../Modal/Modal";
import css from "./LogOutBtn.module.css";

export default function LogOutBtn() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: logout, isPending } = useMutation({
    mutationFn: logoutUser,
    onSettled: () => {
      clearToken();
      queryClient.setQueryData(["currentUser"], null);
      navigate("/home");
    },
  });

  return (
    <>
      <button
        type="button"
        className={css.logout}
        onClick={() => setIsOpen(true)}
      >
        Log out
      </button>

      {isOpen && (
        <Modal
          onClose={() => setIsOpen(false)}
          className={css.modal}
          closeClassName={css.close}
        >
          <div className={css.circle}>
            <img
              src="src/assets/registration/cat_review.png"
              alt="cat"
              width={44}
              height={44}
            />
          </div>
          <p className={css.title}>Already leaving?</p>
          <div className={css.actions}>
            <button
              type="button"
              className={css.yes}
              onClick={() => logout()}
              disabled={isPending}
            >
              Yes
            </button>
            <button
              type="button"
              className={css.cancel}
              onClick={() => setIsOpen(false)}
            >
              Cancel
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
