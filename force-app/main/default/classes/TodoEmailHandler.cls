public class TodoEmailHandler {

    public static void sendEmail(List<Todo__c> todos, String actionType){

        List<Messaging.SingleEmailMessage> emailList = new List<Messaging.SingleEmailMessage>();

        for(Todo__c todo : todos){

            Messaging.SingleEmailMessage mail = new Messaging.SingleEmailMessage();

            mail.setToAddresses(new String[] {'saha.akash4701@gmail.com'});
            
            mail.setSubject('Todo Record ' + actionType);

            String body = 'Todo Name: ' + todo.Name + '\n';
            
            if(actionType != 'DELETED'){
                body += 'Done Status: ' + todo.Done__c + '\n';
            }

            body += 'Action: ' + actionType;

            mail.setPlainTextBody(body);

            emailList.add(mail);
        }

        if(!emailList.isEmpty()){
            Messaging.sendEmail(emailList);
            // System.debug('Email would have been sent');
        }
    }
}