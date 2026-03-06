public with sharing class TodoController {
    @AuraEnabled
    public static Id addTodo(String todoName,Boolean done,String status){
        try {
            Todo__c todo = new Todo__c(Name = todoName, Done__c = done, Status__c = status);
            insert todo;
            return todo.Id;
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }

    @AuraEnabled
    public static void completeTodo(Id todoId,Boolean done){
        try{
            Todo__c todo=new Todo__c(Id=todoId,Done__c=done);
            update todo;
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }

    } 
    @AuraEnabled
    public static void updateTodoName(Id todoId, String newName, String status){

        try {
            Todo__c todo= new Todo__c(Id=todoId,Name=newName,Status__c=status);
            update todo;

            
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }
        
    @AuraEnabled
    public static void deleteTodo(Id todoId){
        try{
            delete new Todo__c(Id=todoId);
        }catch(Exception e){
            throw new AuraHandledException(e.getMessage());
        }

    }

    @AuraEnabled
    public static List<Todo> getAllTodos(){
        try{
            List <Todo__c> records=[
                SELECT Id,Name,Done__c,Status__c,CreatedDate
                FROM Todo__c
                WHERE CreatedDate = LAST_N_DAYS:30
                ORDER BY CreatedDate DESC
            ];
            return wrapTodos(records);

        }catch(Exception e){
            throw new AuraHandledException(e.getMessage());
        }
        
    }

    private static List<Todo> wrapTodos(List<Todo__c> records){
       List<Todo> todos=new List<Todo>();
       for(Todo__c record:records){
        Todo t=new Todo();
        t.todoId=record.Id;
        t.todoName=record.Name;
        t.done=record.Done__c;
        t.status=record.Status__c;
        t.CreatedDate=record.CreatedDate.date();
        todos.add(t);

       } 
       return todos;
    }

    public class Todo{
        @AuraEnabled public Id todoId;
        @AuraEnabled public String todoName;
        @AuraEnabled public Boolean done;
        @AuraEnabled public Date CreatedDate; 
        @AuraEnabled public String status;
    }
       
    }
