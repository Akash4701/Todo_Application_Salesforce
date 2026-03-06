public with sharing class TodoCommentController {
    @AuraEnabled
    public static Id addComment(Id todoId,String CommentText){
        try{
            Todo_Comment__c comment=new Todo_Comment__c(Todo__c=todoId,comment__c=CommentText);
            insert comment;
            return comment.Id;
        }
        catch(Exception e){
            System.debug('Error occurred while adding comment: ' + e.getMessage());
            return null;
        }
    }

    @AuraEnabled
    public static void deleteComment(Id commentId){
        try{
            delete new Todo_Comment__c(Id=commentId);
        }
        catch(Exception e){
            System.debug('Error occurred while deleting comment: ' + e.getMessage());
        }
    }

    @AuraEnabled(cacheable=true)
    public static List<Todo_Comment__c> ListComments(Id todoId){
        try {
            return [SELECT Id, Todo__c, comment__c,CreatedDate FROM Todo_Comment__c WHERE Todo__c = :todoId ORDER BY CreatedDate DESC];
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }
}