import React, { useCallback, useEffect, useState } from "react";
import StockCommentForm from "./StockCommentForm/StockCommentForm";
import { commentGetAPI, commentPostAPI } from "../../Services/CommentService";
import { toast } from "react-toastify";
import { CommentGet } from "../../Models/Comment";
import Spinner from "../Spinners/Spinner";
import StockCommentList from "../StockCommentList/StockCommentList";

type Props = {
  stockSymbol: string;
};

export type CommentFormInputs = {
  title: string;
  content: string;
};

const StockComment = ({ stockSymbol }: Props) => {
  const [comments, setComments] = useState<CommentGet[]>([]);
  const [loading, setLoading] = useState(false);

  const getComments = useCallback(async () => {
    try {
      setLoading(true);
      const res = await commentGetAPI(stockSymbol);
      setComments(res?.data ?? []);
    } catch (err) {
      toast.warning("Failed to load comments.");
      setComments([]);
    } finally {
      setLoading(false);
    }
  }, [stockSymbol]);

  useEffect(() => {
    if (stockSymbol) getComments();
  }, [stockSymbol, getComments]);

  const handleComment = async (e: CommentFormInputs) => {
    try {
      const res = await commentPostAPI(e.title, e.content, stockSymbol);
      if (res) {
        toast.success("Comment created successfully!");
        getComments();
      }
    } catch (err) {
      toast.warning("Failed to create comment.");
    }
  };

  return (
    <div className="flex flex-col">
      {loading ? <Spinner /> : <StockCommentList comments={comments} />}
      <StockCommentForm symbol={stockSymbol} handleComment={handleComment} />
    </div>
  );
};

export default StockComment;
