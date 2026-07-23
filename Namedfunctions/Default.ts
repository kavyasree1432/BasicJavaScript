
function mydata ( myname:string , myage:number, bankofer:string="As seniour citizen 10% ROI"):void
{
    if(myage>60)// check condition where age is more than 60
    {
        console.log("with your name" +myname+",with respect to age :"+myage+",offer is "+bankofer );
    }

    else
    {
        console.log("not elgible 10 ROI ");
    }   
}
 mydata("kavya sree",20);
  mydata("kavya", 70);



  






