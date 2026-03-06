trigger TodoTrigger on Todo__c (
    // after insert, 
    after update
    


) {
    
    if(Trigger.isAfter){
        
        // if(Trigger.isInsert){
        //     TodoEmailHandler.sendEmail(Trigger.new, 'CREATED');
        // }
        
        if(Trigger.isUpdate){
            TodoEmailHandler.sendEmail(Trigger.new, 'UPDATED');
        }
        
     
    }
}