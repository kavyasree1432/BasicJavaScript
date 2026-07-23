
function mydata ( myname:string , myadhar?:string):void
{
    if(myadhar==undefined)// check condition weather provided adhar or not 
    {
        console.log("here is my name only:" + myname );
    }

    else
    {
        console.log("my data is :" +myname+ "my adhar is :" +myadhar )
    }   
}
 mydata("kavya sree");
  mydata("kavya", 1267);







