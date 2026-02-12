import React from "react";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import type { CommentFormInputs } from "../StockComment";

type Props = {
  symbol: string;
  handleComment: (e: CommentFormInputs) => void;
};

const validation = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  content: Yup.string().required("Content is required"),
});

const StockCommentForm = ({ symbol, handleComment }: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CommentFormInputs>({ resolver: yupResolver(validation) });

  const onSubmit = (data: CommentFormInputs) => {
    handleComment(data);
    reset();
  };

  return (
    <form className="mt-4 ml-4" onSubmit={handleSubmit(onSubmit)}>
      <input
        type="text"
        id="title"
        className="mb-1 bg-white border border-gray-300 text-gray-900 sm:text-sm rounded-lg block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
        placeholder="Title"
        {...register("title")}
      />
      {errors.title?.message ? (
        <p className="mb-3 text-sm text-red-500">{errors.title.message}</p>
      ) : (
        <div className="mb-3" />
      )}

      <div className="py-2 px-4 mb-2 bg-white rounded-lg border border-gray-200 dark:bg-gray-800 dark:border-gray-700">
        <label htmlFor="comment" className="sr-only">
          Your comment
        </label>
        <textarea
          id="comment"
          rows={6}
          className="px-0 w-full text-sm text-gray-900 border-0 focus:ring-0 focus:outline-none dark:text-white dark:placeholder-gray-400 dark:bg-gray-800"
          placeholder="Write a comment..."
          {...register("content")}
        />
      </div>
      {errors.content?.message ? (
        <p className="mb-3 text-sm text-red-500">{errors.content.message}</p>
      ) : (
        <div className="mb-3" />
      )}

      <button
        type="submit"
        className="inline-flex items-center py-2.5 px-4 text-xs font-medium text-center text-white bg-lightGreen rounded-lg focus:ring-4 focus:ring-primary-200 hover:opacity-90"
      >
        Post comment
      </button>
    </form>
  );
};

export default StockCommentForm;
