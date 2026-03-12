import { api, wire } from 'lwc';
import LightningModal from "lightning/modal";
import addComment from '@salesforce/apex/TodoCommentController.addComment';
import listComments from '@salesforce/apex/TodoCommentController.ListComments';
import { refreshApex } from '@salesforce/apex';

export default class CommentItem extends LightningModal {

    @api todoId;
    commentInput = "";

    comments = [];
    wiredCommentsResult;

    // Load comments
    @wire(listComments, { todoId: '$todoId' })
    wiredComments(result){
        this.wiredCommentsResult = result;

        if(result.data){
            console.log('Comments:', result.data);

            this.comments = result.data;
        }
        else if(result.error){
            console.error(result.error);
        }
    }

    handleCommentInputChange(event){
        this.commentInput = event.detail.value;
    }

    handleAddComment(){
        console.log('Adding comment:', this.commentInput, 'to todoId:', this.todoId);

        if(!this.commentInput){
            return;
        }
        console.log('Calling addComment with:', {
            todoId: this.todoId,
            CommentText: this.commentInput
        });

        addComment({
            todoId:this.todoId,
            CommentText:this.commentInput
        })
        .then((result)=>{
            console.log('Comment added successfully',result);
            this.commentInput="";
            refreshApex(this.wiredCommentsResult);
        })
        .catch(error=>{
            console.error('Error adding comment',error.getmessage());
        });
    }

    handleOkay() {
        this.close("okay");
    }
}