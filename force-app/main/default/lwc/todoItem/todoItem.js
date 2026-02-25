import { LightningElement,api,track } from 'lwc';
import completeTodo from '@salesforce/apex/TodoController.completeTodo';
import deleteTodo from '@salesforce/apex/TodoController.deleteTodo';
import updateTodoName from '@salesforce/apex/TodoController.updateTodoName';
export default class TodoItem extends LightningElement {
    @api todoId;
    @api todoName;
    @api done=false;
    @api createdDate;
    @api isEditMode=false;
    @track editedName;

    get containerClass(){
        return this.done?'todo-item done':'todo-item upcoming';
    }

    get iconName(){
        return this.done?'utility:check':'utility:close';
    }
    get formattedDate() {
        console.log('this.createdDate:', this.createdDate);

    if (!this.createdDate) return '';

    const date = new Date(this.createdDate);

    return new Intl.DateTimeFormat('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(date);
}



    handleNameChange(event){
        this.editName=event.target.value;
    }
    cancelHandler(){
        this.isEditMode=false;
    }
    editHandler(){
      this.isEditMode=true;
    }

    updateHandler(){
        updateTodoName({
            todoId:this.todoId,
            newName:this.editedName
        }).then(result=>{
            console.log('Todo updated successfully:', result);
            this.isEditMode=false;
            const updateEvent=new CustomEvent('todoupdated',{detail:{todoId:this.todoId,todoName:this.editedName}});
            this.dispatchEvent(updateEvent);    
        }).catch(error=>{
            console.error('Error updating todo:', error);

        })

    }

    completeHandler(){
        completeTodo({
            todoId:this.todoId,
            
            done:!this.done
        }).then(result=>{
            console.log('Todo updated successfully:', result);
            this.done=!this.done;
            const updateEvent=new CustomEvent('todoupdated',{detail:{todoId:this.todoId,done:this.done}});
            this.dispatchEvent(updateEvent)
        }).catch(error=>{
            console.error('Error updating todo:', error);
        });

    }
deleteHandler(){
    deleteTodo({todoId:this.todoId})
    .then(result=>{
        console.log('Todo deleted successfully:', result);
        // Dispatch a custom event to notify the parent component to refresh the todo list
        const deleteEvent=new CustomEvent('tododeleted',{detail:{todoId:this.todoId}});
        this.dispatchEvent(deleteEvent);
    })
    .catch(error=>{
        console.error('Error deleting todo:', error);
    });

}


    // connectedCallback() {
    //     console.log('Todo Item Created:', { todoId: this.todoId, todoName: this.todoName, done: this.done });
    // }
}