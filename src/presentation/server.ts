import { CheckService } from "../domain/use-cases/checks/check-service";
import { CronService } from "./cron/cron-service";

export class Server {


    public static start() {
        console.log("Server started");

      CronService.createJob(
        '*/10 * * * * *',
        () => {
         const date = new Date();
              const url = 'http://localhost:3000/';
             // new CheckService().execute('https://google.com');
              new CheckService(
                () => console.log('Success on check ' + url),
                (error) => console.log(error)
              ).execute(url);
        }
      );
    }

}


