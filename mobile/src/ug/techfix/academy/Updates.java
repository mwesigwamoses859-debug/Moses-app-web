package ug.techfix.academy;
import android.app.*;
import android.app.job.*;
import android.content.*;
import java.net.*;
import java.util.Scanner;
import org.json.JSONObject;
public class Updates extends JobService {
 public boolean onStartJob(JobParameters job){
  new Thread(()->{
   boolean retry=false;
   try{
    HttpURLConnection con=(HttpURLConnection)new URL(Home.BASE+"/api/academy?notice=1").openConnection();
    con.setConnectTimeout(10000); con.setReadTimeout(10000);
    try(Scanner s=new Scanner(con.getInputStream(),"UTF-8")){
     String message=new JSONObject(s.useDelimiter("\\A").next()).getString("announcement");
     SharedPreferences p=getSharedPreferences("public",0);
     if(!message.isEmpty()&&!message.equals(p.getString("last",""))){
      NotificationManager n=getSystemService(NotificationManager.class);
      n.createNotificationChannel(new NotificationChannel("news","Academy announcements",3));
      n.notify(1,new Notification.Builder(this,"news").setSmallIcon(android.R.drawable.ic_dialog_info).setContentTitle("MosesTechFix Academy").setContentText(message).setStyle(new Notification.BigTextStyle().bigText(message)).setAutoCancel(true).setContentIntent(PendingIntent.getActivity(this,0,new Intent(this,Home.class),PendingIntent.FLAG_IMMUTABLE)).build());
      p.edit().putString("last",message).apply();
     }
    }finally{con.disconnect();}
   }catch(Exception e){retry=true;}
   jobFinished(job,retry);
  }).start();return true;
 }
 public boolean onStopJob(JobParameters p){return false;}
}
