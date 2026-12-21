package ug.techfix.academy;

import android.app.*;
import android.app.job.*;
import android.content.*;
import android.net.Uri;
import android.os.*;
import android.graphics.*;
import android.view.*;
import android.widget.*;
import org.json.*;
import java.util.Scanner;

public class Home extends Activity {
 static final String BASE="https://mosestechfixsolution.com";
 LinearLayout body;
 ScrollView scroll;
 boolean lg;
 int px(int n){return Math.round(n*getResources().getDisplayMetrics().density);}
 TextView text(String value,int size){
  TextView t=new TextView(this); t.setText(value); t.setTextSize(size); t.setTextColor(0xff103052);
  t.setPadding(0,px(6),0,px(8)); if(size>19)t.setTypeface(Typeface.DEFAULT_BOLD);
  body.addView(t);return t;
 }
 void action(String label,Runnable r){
  Button b=new Button(this); b.setText(label); b.setTextSize(16); b.setAllCaps(false);
  b.setBackgroundTintList(android.content.res.ColorStateList.valueOf(0xff075d74));b.setTextColor(Color.WHITE);
  b.setOnClickListener(v->r.run());body.addView(b,-1,-2);
 }
 void visit(String path){
  try{startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(path.startsWith("/")?BASE+path:path)));}
  catch(ActivityNotFoundException e){Toast.makeText(this,"Please install a web browser",Toast.LENGTH_LONG).show();}
 }
 public void onCreate(Bundle s){
  super.onCreate(s);scroll=new ScrollView(this);body=new LinearLayout(this);body.setOrientation(LinearLayout.VERTICAL);
  body.setPadding(px(20),px(24),px(20),px(32));scroll.addView(body);scroll.setBackgroundColor(0xfff2f7fa);
  scroll.setOnApplyWindowInsetsListener((v,i)->{v.setPadding(0,i.getSystemWindowInsetTop(),0,i.getSystemWindowInsetBottom());return i;});
  setContentView(scroll); menu();
 }
 void menu(){
  body.removeAllViews();scroll.scrollTo(0,0);
  text("MOSES TECHFIX    /    ACADEMY",15).setTextColor(0xff006753);
  text(lg?"Ebisomo byange":"My classroom",32);
  text(lg?"Soma ku ssimu yo. Yingira ku mukutu okulaba ebibuuzo n’ebivudde mu bigezo.":"Open your account in your browser. Sample exercises below work without internet.",16);
  action(lg?"Yingira oba weewandiise":"Sign in or register",()->visit("/academy-office"));
  action(lg?"Ebisomo n’obudde":"Lessons, timetable and videos",()->visit("/academy"));
  action(lg?"Ebigezo ne satifikeeti":"Exams and certificates",()->visit("/academy-office#assessment"));
  action(lg?"Weereza ennamba y’okusasula":"Submit MTN reference",()->visit("/academy-office#pay"));
  action(lg?"Yogera ne Moses":"Ask Moses on WhatsApp",()->visit("https://wa.me/256708262179"));
  JobScheduler jobs=getSystemService(JobScheduler.class);
  boolean active=jobs.getPendingJob(71)!=null;
  action(active?"Turn off announcement checks":"Enable periodic announcement alerts",()->{
   if(active)jobs.cancel(71);
   else if(Build.VERSION.SDK_INT>=33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS")!=0){
    requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"},11);return;
   }else schedule();
   menu();
  });
  action(lg?"English":"Luganda",()->{lg=!lg;menu();});
  text(lg?"Weegezeemu nga tolina yintaneeti":"Practice offline",24);
  try(Scanner s=new Scanner(getAssets().open("lessons.json"),"UTF-8")){
   JSONArray list=new JSONArray(s.useDelimiter("\\A").next());
   for(int i=0;i<list.length();i++){
    JSONArray row=list.getJSONArray(i);
    String name=row.getString(0),lesson=row.getString(lg?2:1);
    action(name,()->new AlertDialog.Builder(this).setTitle(name).setMessage(lesson).setPositiveButton("OK",null).show());
   }
  }catch(Exception e){text("Offline lessons unavailable",16);}
 }
 void schedule(){getSystemService(JobScheduler.class).schedule(new JobInfo.Builder(71,new ComponentName(this,Updates.class)).setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).setPersisted(true).setPeriodic(3600000L).build());}
 public void onRequestPermissionsResult(int code,String[] permissions,int[] result){super.onRequestPermissionsResult(code,permissions,result);if(code==11&&result.length>0&&result[0]==0){schedule();menu();}}
}
