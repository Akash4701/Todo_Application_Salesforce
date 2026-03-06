import { LightningElement } from 'lwc';
import addTodo from '@salesforce/apex/TodoController.addTodo';
import getAllTodos from '@salesforce/apex/TodoController.getAllTodos';
import Toast from 'lightning/toast';
export default class HelloWorld extends LightningElement {
    time = '';
    greeting = '';

    connectedCallback(){
        this.loadTodos();
        this.getTime();
        this.timer = setInterval(() => {
            this.getTime();
        }, 1000); // update every 1 second
    }

    disconnectedCallback() {
        clearInterval(this.timer); // important to prevent memory leak
    }

    getTime(){
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();

        this.time = `${this.getHour(hours)}:${this.getDoubleDigit(minutes)}:${this.getDoubleDigit(seconds)} ${this.getMidDay(hours)}`;
        this.greeting = this.setGreeting(hours);
    }

    getHour(hours){
        return hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
    }

    getMidDay(hours){
        return hours >= 12 ? 'PM' : 'AM';
    }

    getDoubleDigit(digit){
        return digit < 10 ? '0' + digit : digit;
    }

    setGreeting(hours){
        return hours < 12 
            ? "Good Morning" 
            : hours < 18 
            ? "Good Afternoon" 
            : "Good Evening";
    }

    todoInput = '';

handleInputChange(event) {
    
    this.todoInput = event.target.value;
}
 todos=[];
 loadTodos() {
    getAllTodos()
        .then(result => {
            console.log('Todos:', result);


            this.todos = result;
        })
        .catch(error => {
            console.error('Error loading todos', error);
        });
}

     value = 'inProgress';

    get options() {

        return [
            { label: 'New', value: 'new' },
            { label: 'In Progress', value: 'inProgress' },
             { label: 'On Hold', value: 'onHold' },
              { label: 'Completed', value: 'completed' },
            { label: 'Cancelled', value: 'cancelled' },
        ];

    }

    handleChange(event) {
        this.value = event.detail.value;
    }
    handleAddTodo(){
        
        //  you do not have access the document object directly in LWC, you need to use this.template to access the component's DOM
        const inputBox=this.template.querySelector('lightning-input');
        const todoText=inputBox.value.trim();

        console.log('Selected status:', this.value);
      

        addTodo({

            todoName:todoText,
            done:false,
            status:this.value
        }).then(result=>{
            console.log('Todo added successfully:', result);
              const newTodo = {
            Id: result,
            Name: todoText,
            Done__c: false
        };

        this.todos = [...this.todos, newTodo];
            Toast.show({
                  label: 'Todo added successfully!',
            message: 'Todo added successfully!',
            mode: 'sticky',
            variant: 'info'
        }, this);
            inputBox.value='';
            this.loadTodos();
        }).catch(error=>{
            console.error('Error adding todo:', error);
        })
      

    }
    deleteHandler(){
       this.loadTodos();
    }
    updateHandler(){
        this.loadTodos();
    }
    get upcomingTasks(){
            return this.todos && this.todos.filter(todo=>todo.done===false) 
        }
        
        get completedTasks(){
            return this.todos && this.todos.filter(todo=>todo.done===true) 
        }
}