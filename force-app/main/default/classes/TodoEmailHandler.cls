public class TodoEmailHandler {

    public static void sendEmail(List<Todo__c> todos, String actionType){

        if(todos == null || todos.isEmpty()){
            return;
        }

        List<Messaging.SingleEmailMessage> emailList = new List<Messaging.SingleEmailMessage>();

        for(Todo__c todo : todos){

            Messaging.SingleEmailMessage mail = new Messaging.SingleEmailMessage();

           
            // mail.setTargetObjectId(UserInfo.getUserId());
            mail.setToAddresses(new List<String>{'saha.akash4701@gmail.com'});
            mail.setSaveAsActivity(false);

            mail.setSubject('Todo Record ' + actionType);
            String body = 'Todo Name: ' + todo.Name + '\n';
            if(actionType != 'DELETED'){
                body += 'Done Status: ' + String.valueOf(todo.Done__c) + '\n';
            }

            body += 'Action: ' + actionType;

            mail.setPlainTextBody(body);

            emailList.add(mail);
        }

        if(!emailList.isEmpty()){

            Messaging.SendEmailResult[] results = Messaging.sendEmail(emailList);

            for(Messaging.SendEmailResult res : results){
                if(!res.isSuccess()){
                    for(Messaging.SendEmailError err : res.getErrors()){
                        System.debug('EMAIL ERROR: ' + err.getMessage());
                    }
                } else {
                    System.debug('Email Sent Successfully');
                }
            }
        }
    }
}