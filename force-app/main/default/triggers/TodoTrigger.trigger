trigger TodoTrigger on Todo__c (
    after insert, 
    after update, 
    after delete
) {
    
    if(Trigger.isAfter){
        
        if(Trigger.isInsert){
            TodoEmailHandler.sendEmail(Trigger.new, 'CREATED');
        }
        
        if(Trigger.isUpdate){
            TodoEmailHandler.sendEmail(Trigger.new, 'UPDATED');
        }
        
        if(Trigger.isDelete){
            TodoEmailHandler.sendEmail(Trigger.old, 'DELETED');
        }
    }
}