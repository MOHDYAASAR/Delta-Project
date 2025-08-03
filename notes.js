//Authenticate->signup/login
//Authorisation->user ke paas kya kya karne ka access hai for ex(we can delete our post but not others) login karne ke baad
//passport->Library helps in Authentications
//strategy->methods to login/signup( using,google,facebook,password based,microsoft)
//passport->Express Compaitable authentication middleware for node js
//passport-local->for Local strategy(Username,password)
//we can implemennt multiple login strategies
//passport local mongoose ->use if you are dealing with mongoDb
//passsport local mongoose ->we have to use passport local mongoose in our defined Schema As Plug in(always add plugin to your schema)
//Syntax->schemaName.plugin(passportLocalMongoose)
//passport local mongoose-> add byDefault username,password fields,and add Hashing and salting No need to define(name ,password ) in our schema
//also add methods like change pwd,authenticate(Kya user pehle se registerd tha ya nahi tha),
//passport uses session
//a Web application needs the ability to identify users, as they browse from page to page. This series of requests,responses each associated with same user is known as session
//ek session ke andar user ek baar ich signUp/login kare page change karne par vuse har baar login karneko na pooche so for that reason we use(app.use(passport.session()));
//passport.use(new LocalStrategy(User.authenticate()));->use Local Strategy to authenticate Users
//passport.seraliseUser->used to save info about user into Session
//passport.deseraliseUser->To unsave/remove User Info From a session
//register(user,password)->This method take two parameters one is user and other is password and stores user into database it automatically checks if username already exists in database and uniqueness of our username.
//passport-local-mongoose use bydefault(pbkdf2 hashing algorithm)
//passport.authenticate()->passed as route middleware
//router.post("/login",passport.authenticate(),async())->authenticate success hue baad ich async call back execute hota so agar authentiacte nai hua toh same page pe redirect hojati
//req.isAuthenticated->passport method check if User is Logged in or Not (Kya Current User Session ke andar stored hai (serailise session matlab user ke iinfo session ke andar save karte hai))
//kya vo stored user authenticated hai(already loggged in hai kya??)
//so we need to check at create New ListingRoute kya user logged in hai? before rendering our listing form
//jaise hi login karte hi passport user ki information ko store karata hai in (req.users)
//passport has by defaultMethod named as->req.logout helps to delete user info from currentSession
//passport->automatically stores user info after ImmediateLogin in req object(req.users)
//if(req.user)==undefined koi loggin ich karko nai hai so we have to show both login,signUp
//if(req.user)==valid (koi object hai toh)toh koi login karko hai so we have to show only logout
//req object is not directly accessible in ejs templates so we have to store in local variables and need to access from localVariable
//res.locals.currUser = req.user->stores curr User details into currUser local Variable and we write this line in a middleWare
//generally after registering into our webisite it doesnt took up as login Automatically we need to explicitly login 
//to avoid this we have a passport method->req.login(registerdUser,(err)) we pass user detail as parameter to login automatically after Immediate SignUp
//if a user wants to add a listing we asked him to login after he logs in we need to take him the same add listing page to make our website Easy to use
//Inorder To provide better performance
//->Generally Req object stores many Information about our request(its path,its Complete Url which we are trying to access)
//req.originalUrl->Complete Url which we are trying to access if we store this url into a req.session.redirectUrl(creating a redirect parameter into sesssion object)
//authenticate(yaani signUp/login)karte hi session me redirectUrl save kare so udddd jata(session poora reset hojata)
//so we need to store it in local Variables
//so finally we conclude that url aako user logged in nahi jab ich save karana kaiku kato login karte hi vune kaan jana tha ki vhan redirect karne
//agar used logged in nai hoko hai toh vune jaha janeki req bheja ki vo store karo in (req.session.redirectUrl) and 
//
if(req.session.redirectUrl){
req.locals.redirectUrl = req.session.redirectUrl;
}
//

//MVC->Model,view Controller(code likhne ka tarika)
//Implement Design patterns For Listings
//Model->Schema and Database Files
//View->Ejs Templates Frontend Files
//Controller->routes,Backend Files