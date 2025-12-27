//? ---DOM al links
let today_in_space_link = document.getElementById("today_in_space_link");
let planets_link = document.getElementById("planets_link");
let launches_link = document.getElementById("launches_link");
//? ---DOM al pages
let today_in_space = document.getElementById("today-in-space");
let launches = document.getElementById("launches");
let planets = document.getElementById("planets");
let launches_grid=document.getElementById("launches-grid");
let featured_launch=document.getElementById("featured-launch");
//?---catch load btn element
let loadbtn = document.getElementById("load-date-btn");
//?---catch DateInput element
let Dateinput = document.getElementById("apod-date-input");
//?---catch dateOfinput element
let dateOfinput = document.getElementById("dateOfinput");
//?--catch rowData element:
let rowData = document.getElementById("rowData");
//?--catch date element:
let apod_date = document.getElementById("apod-date");
//?--catch img element:
let img = document.getElementById("apod-image");
//?--catch title element:
let apod_title = document.getElementById("apod-title");
//?--catch detail element:
let apod_date_detail = document.getElementById("apod-date-detail");
//?--catch explanation element:
let apod_explanation = document.getElementById("apod-explanation");
//?--catch infoOfdate element:
let apod_date_info = document.getElementById("apod-date-info");
//?--catch todaybtn
let todaybtn = document.getElementById("today-apod-btn");
//? catch content of planet:
let planet_name = document.getElementById("planet-detail-name");
let imgplanet = document.getElementById("planet-detail-image");
let planet_description = document.getElementById("planet-detail-description");
let planet_distance = document.getElementById("planet-distance");
let planet_radius = document.getElementById("planet-radius");
let planet_mass = document.getElementById("planet-mass");
let planet_density = document.getElementById("planet-density");
let planet_period = document.getElementById("planet-orbital-period");
let planet_rotation = document.getElementById("planet-rotation");
let planet_moons = document.getElementById("planet-moons");
let planet_gravity = document.getElementById("planet-gravity");
let planet_discoverer = document.getElementById("planet-discoverer");
let planeT_date = document.getElementById("planet-discovery-date");
let planet_type = document.getElementById("planet-body-type");
let planet_volum = document.getElementById("planet-volume");
let mass = document.getElementById("Mass");
let Surface_gravity = document.getElementById("Surface_gravity");
let Density = document.getElementById("Density");
let Axial_til = document.getElementById("Axial_tilt");
let planet_perihelion = document.getElementById("planet-perihelion");
let planet_aphelion = document.getElementById("planet-aphelion");
let planet_eccentricity = document.getElementById("planet-eccentricity");
let planet_inclination = document.getElementById("planet-inclination");
let planet_axial_tilt = document.getElementById("planet-axial-tilt");
let planet_temp = document.getElementById("planet-temp");
let planet_escape = document.getElementById("planet-escape");
let planet_card = document.querySelectorAll(" .planet-card");


//* event on loadBtn
loadbtn.addEventListener("click", function () {
  displayDate(Dateinput.value);
});
//* when change value of date input
Dateinput.addEventListener("change", function () {
  dateOfinput.innerHTML = `${formatDate2(Dateinput.value)}`;
});
//* when click on todaybtn
todaybtn.addEventListener("click", function () {
  //* obeject contain on data of day
  let today = new Date();
  let yyyy = today.getFullYear();
  let mm = String(today.getMonth() + 1).padStart(2, "0");
  let dd = String(today.getDate()).padStart(2, "0");  

  //* change formatte from (Thu Dec 25 2025 19:32:27) ==> (December 25, 2025)
  let formattedDate = `${yyyy}-${mm}-${dd}`;
  Dateinput.value = formattedDate;
   dateOfinput.innerHTML = `${formatDate2(Dateinput.value)}`;
  displayDate(Dateinput.value);

});
//*display fumction
async function displayDate(day) {
  let response = await fetch(
    `https://api.nasa.gov/planetary/apod?api_key=SWFBbcDbr2EV9I0vshNANaaXYWtcKYZBPbVG8WgP&date=${day}`
  );

  let data;
  if (response.ok) {
    data = await response.json();
  }
  img.setAttribute("src", data.url);
  apod_date.innerHTML = ` Astronomy Picture of the Day - ${formatDate(day)}`;
  apod_title.innerHTML = ` ${data.title}`;
  apod_date_detail.innerHTML = `<i class="far fa-calendar mr-2"></i>${formatDate(
    day
  )}</span>`;
  apod_explanation.innerHTML = `${data.explanation}`;
  apod_date_info.innerHTML = `${formatDate(day)}`;
}

//* func that return date (month(complete word)-dd-yyyy)
function formatDate(dateString) {
  let date2 = new Date(dateString);

  return date2.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
//* func that return date (month(only 3letter)-dd-yyyy)
function formatDate2(dateString) {
  let date2 = new Date(dateString);
  return date2.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}



for (let i = 0; i < planet_card.length; i++) {
  planet_card[i].addEventListener("click", function () {
    let id = planet_card[i].getAttribute("data-planet-id");
    displayplanet(i);
  });
}

async function displayplanet(i) {
  let response = await fetch(
    "https://solar-system-opendata-proxy.vercel.app/api/planets"
  );
  let data;
  if (response.ok) {
    data = await response.json();
  }
let vol =data.bodies[i].vol.volValue;

  planet_name.innerHTML = data.bodies[i].englishName;
  imgplanet.setAttribute("src", data.bodies[i].image);
  planet_description.innerHTML =  data.bodies[i].description;
  planet_distance.innerHTML =`${ Math.floor( data.bodies[i].semimajorAxis / 1000000)} km`;
  planet_radius.innerHTML = ` ${data.bodies[i].meanRadius}  km`;
  planet_mass.innerHTML = `${data.bodies[i].mass.massValue} × 10^25 kg`;
  planet_density.innerHTML =  `${data.bodies[i].density}  g/cm³`;
  planet_period.innerHTML = `${ data.bodies[i].sideralOrbit} days`;
  planet_rotation.innerHTML = `${data.bodies[i].sideralRotation} hours`;
  planet_moons.innerHTML =  data.bodies[i].moons!=null?data.bodies[i].moons.length:"0"
  planet_gravity.innerHTML=`${data.bodies[i].gravity} m/s²`;
  planet_discoverer.innerHTML= data.bodies[i].discoveredBy ? data.bodies[i].discoveredBy : "Known since antiquity";;
  planeT_date.innerHTML=data.bodies[i].discoveryDate?data.bodies[i].discoveryDate:"Ancient times";
  planet_type.innerHTML=data.bodies[0].bodyType;
  planet_volum.innerHTML= `${data.bodies[i].vol.volValue}× 10^13 km³`;
   mass.innerHTML=`Mass:${data.bodies[i].mass.massValue} × 10^25 kg`;
   Surface_gravity.innerHTML=`Surface gravity: ${data.bodies[i].gravity} m/s²`;
   Density.innerHTML= `Density:${data.bodies[i].density} g/cm³`;
   Axial_til.innerHTML=`Axial tilt:${data.bodies[i].axialTilt}} g/cm³`;
   planet_perihelion.innerHTML= `${Math.floor( data.bodies[i].perihelion / 1000000)}M km`
   planet_aphelion.innerHTML=`${ Math.floor(data.bodies[i].aphelion / 1000000)}M km`
   planet_eccentricity.innerHTML=data.bodies[i].eccentricity
   planet_inclination.innerHTML=`${data.bodies[i].inclination}°`
   planet_axial_tilt.innerHTML=data.bodies[i].axialTilt
   planet_temp.innerHTML=`${data.bodies[i].avgTemp}°C`;
   planet_escape.innerHTML=`${(data.bodies[i].escape)/1000}  km/s`;
 
  
}



function getDaysUntilLaunch(netDate) {
  const launchDate = new Date(netDate);
  const today = new Date();

  const diffTime = launchDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays;
}

function calcalte(firstlanches_net){
  let  daysUntilLaunch = getDaysUntilLaunch(firstlanches_net);
  return daysUntilLaunch;
}
function formatLaunchDate(netDate) {
  const date = new Date(netDate);

  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
function formatLaunchTimeUTC(netDate) {
  const date = new Date(netDate);

  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  }) + " UTC";
}

async function launchesMethod() {
  let response =await fetch("https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?format=json");
  let data;
  let allLaunches;
  if(response.ok){
    data=await response.json();
   allLaunches= data.results;
  }
  displayfirstsection(allLaunches[0])
  displaysecondsection(allLaunches);
}

function displayfirstsection(firstlanches){
  featured_launch.innerHTML= `
        <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
            <div class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                    <div>
                        <div class="flex items-center gap-3 mb-4">
                            <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                                <i data-fa-i2svg=""><svg class="svg-inline--fa fa-star" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="star" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" data-fa-i2svg=""><path fill="currentColor" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"></path></svg></i>
                                Featured Launch
                            </span>
                            <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                                Go
                            </span>
                        </div>
                        
                        <h3 class="text-3xl font-bold mb-3 leading-tight">Long March 8A | Unknown Payload</h3>
                        
                        <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                            <div class="flex items-center gap-2">
                                <i data-fa-i2svg=""><svg class="svg-inline--fa fa-building" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="building" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M48 0C21.5 0 0 21.5 0 48V464c0 26.5 21.5 48 48 48h96V432c0-26.5 21.5-48 48-48s48 21.5 48 48v80h96c26.5 0 48-21.5 48-48V48c0-26.5-21.5-48-48-48H48zM64 240c0-8.8 7.2-16 16-16h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H80c-8.8 0-16-7.2-16-16V240zm112-16h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H176c-8.8 0-16-7.2-16-16V240c0-8.8 7.2-16 16-16zm80 16c0-8.8 7.2-16 16-16h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H272c-8.8 0-16-7.2-16-16V240zM80 96h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H80c-8.8 0-16-7.2-16-16V112c0-8.8 7.2-16 16-16zm80 16c0-8.8 7.2-16 16-16h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H176c-8.8 0-16-7.2-16-16V112zM272 96h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H272c-8.8 0-16-7.2-16-16V112c0-8.8 7.2-16 16-16z"></path></svg></i>
                                <span>${firstlanches.launch_service_provider.name}</span>
                            </div>
                            <div class="flex items-center gap-2">
                                <i data-fa-i2svg=""><svg class="svg-inline--fa fa-rocket" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="rocket" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M156.6 384.9L125.7 354c-8.5-8.5-11.5-20.8-7.7-32.2c3-8.9 7-20.5 11.8-33.8L24 288c-8.6 0-16.6-4.6-20.9-12.1s-4.2-16.7 .2-24.1l52.5-88.5c13-21.9 36.5-35.3 61.9-35.3l82.3 0c2.4-4 4.8-7.7 7.2-11.3C289.1-4.1 411.1-8.1 483.9 5.3c11.6 2.1 20.6 11.2 22.8 22.8c13.4 72.9 9.3 194.8-111.4 276.7c-3.5 2.4-7.3 4.8-11.3 7.2v82.3c0 25.4-13.4 49-35.3 61.9l-88.5 52.5c-7.4 4.4-16.6 4.5-24.1 .2s-12.1-12.2-12.1-20.9V380.8c-14.1 4.9-26.4 8.9-35.7 11.9c-11.2 3.6-23.4 .5-31.8-7.8zM384 168a40 40 0 1 0 0-80 40 40 0 1 0 0 80z"></path></svg></i>
                                <span>${firstlanches.rocket.configuration.name}</span>
                            </div>
                        </div>
                        
                        
                        <div class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6">
                            <i class="text-2xl text-blue-400" data-fa-i2svg=""><svg class="svg-inline--fa fa-clock" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="clock" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120V256c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2V120c0-13.3-10.7-24-24-24s-24 10.7-24 24z"></path></svg></i>
                            <div>
                                <p class="text-2xl font-bold text-blue-400">${calcalte(firstlanches.net)}</p>
                                <p class="text-xs text-slate-400">Days Until Launch</p>
                            </div>
                        </div>
                        
                        
                        <div class="grid xl:grid-cols-2 gap-4 mb-6">
                            <div class="bg-slate-900/50 rounded-xl p-4">
                                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                                    <i data-fa-i2svg=""><svg class="svg-inline--fa fa-calendar" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="calendar" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M96 32V64H48C21.5 64 0 85.5 0 112v48H448V112c0-26.5-21.5-48-48-48H352V32c0-17.7-14.3-32-32-32s-32 14.3-32 32V64H160V32c0-17.7-14.3-32-32-32S96 14.3 96 32zM448 192H0V464c0 26.5 21.5 48 48 48H400c26.5 0 48-21.5 48-48V192z"></path></svg></i>
                                    Launch Date
                                </p>
                          <p class="font-semibold">${formatLaunchDate(firstlanches.net)}</p>

                            </div>
                            <div class="bg-slate-900/50 rounded-xl p-4">
                                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                                    <i data-fa-i2svg=""><svg class="svg-inline--fa fa-clock" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="clock" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120V256c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2V120c0-13.3-10.7-24-24-24s-24 10.7-24 24z"></path></svg></i>
                                    Launch Time
                                </p>
                                <p class="font-semibold">${formatLaunchTimeUTC(firstlanches.net)}</p>
                            </div>
                            <div class="bg-slate-900/50 rounded-xl p-4">
                                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                                    <i data-fa-i2svg=""><svg class="svg-inline--fa fa-location-dot" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="location-dot" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"></path></svg></i>
                                    Location
                                </p>
                                <p class="font-semibold text-sm">${firstlanches.pad.location.name}</p>
                            </div>
                            <div class="bg-slate-900/50 rounded-xl p-4">
                                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                                    <i data-fa-i2svg=""><svg class="svg-inline--fa fa-globe" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="globe" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64H348.7c2.2 20.4 3.3 41.8 3.3 64zm28.8-64H503.9c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64H380.8c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32H376.7c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0H167.7c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0H18.6C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192H131.2c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64H8.1C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6H344.3c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352H135.3zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6H493.4z"></path></svg></i>
                                    Country
                                </p>
                                <p class="font-semibold">${firstlanches.pad.location.country.name}</p>
                            </div>
                        </div>
                        
                        <p class="text-slate-300 leading-relaxed mb-6">
                            Details TBD.
                        </p>
                    </div>
                    
                    <div class="flex flex-col md:flex-row gap-3">
                        <button class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
                            <i data-fa-i2svg=""><svg class="svg-inline--fa fa-circle-info" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="circle-info" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336h24V272H216c-13.3 0-24-10.7-24-24s10.7-24 24-24h48c13.3 0 24 10.7 24 24v88h8c13.3 0 24 10.7 24 24s-10.7 24-24 24H216c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"></path></svg></i>
                            View Full Details
                        </button>
                       <div class="icons self-end md:self-center">
                            <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                                <i data-fa-i2svg=""><svg class="svg-inline--fa fa-heart" aria-hidden="true" focusable="false" data-prefix="far" data-icon="heart" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M225.8 468.2l-2.5-2.3L48.1 303.2C17.4 274.7 0 234.7 0 192.8v-3.3c0-70.4 50-130.8 119.2-144C158.6 37.9 198.9 47 231 69.6c9 6.4 17.4 13.8 25 22.3c4.2-4.8 8.7-9.2 13.5-13.3c3.7-3.2 7.5-6.2 11.5-9c0 0 0 0 0 0C313.1 47 353.4 37.9 392.8 45.4C462 58.6 512 119.1 512 189.5v3.3c0 41.9-17.4 81.9-48.1 110.4L288.7 465.9l-2.5 2.3c-8.2 7.6-19 11.9-30.2 11.9s-22-4.2-30.2-11.9zM239.1 145c-.4-.3-.7-.7-1-1.1l-17.8-20c0 0-.1-.1-.1-.1c0 0 0 0 0 0c-23.1-25.9-58-37.7-92-31.2C81.6 101.5 48 142.1 48 189.5v3.3c0 28.5 11.9 55.8 32.8 75.2L256 430.7 431.2 268c20.9-19.4 32.8-46.7 32.8-75.2v-3.3c0-47.3-33.6-88-80.1-96.9c-34-6.5-69 5.4-92 31.2c0 0 0 0-.1 .1s0 0-.1 .1l-17.8 20c-.3 .4-.7 .7-1 1.1c-4.5 4.5-10.6 7-16.9 7s-12.4-2.5-16.9-7z"></path></svg></i>
                            </button>
                            <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                                <i data-fa-i2svg=""><svg class="svg-inline--fa fa-bell" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="bell" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M224 0c-17.7 0-32 14.3-32 32V51.2C119 66 64 130.6 64 208v18.8c0 47-17.3 92.4-48.5 127.6l-7.4 8.3c-8.4 9.4-10.4 22.9-5.3 34.4S19.4 416 32 416H416c12.6 0 24-7.4 29.2-18.9s3.1-25-5.3-34.4l-7.4-8.3C401.3 319.2 384 273.9 384 226.8V208c0-77.4-55-142-128-156.8V32c0-17.7-14.3-32-32-32zm45.3 493.3c12-12 18.7-28.3 18.7-45.3H224 160c0 17 6.7 33.3 18.7 45.3s28.3 18.7 45.3 18.7s33.3-6.7 45.3-18.7z"></path></svg></i>
                            </button>
                        </div>
                    </div>
                </div>
                
                <div class="relative">
                    
                    <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
                        <img src="../assets/images/launch-placeholder.png" alt="Long March 8A | Unknown Payload" class="w-full h-full object-cover" onerror="this.onerror=null; this.src='/images/launch-placeholder.png';">
                        <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
                    </div>
                    
                </div>
            </div>
        </div>
    `;
}
function  displaysecondsection(allLaunches){
  let cartona=``;
  for(let i=1;i<allLaunches.length;i++){
    cartona +=` 
    <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
                
                <div class="relative h-48 overflow-hidden bg-slate-900/50">
                           
                   <img src="${allLaunches[i].image?.image_url ?? '../assets/images/launch-placeholder.png'}"

                      alt="Long March 3B/E | Fengyun-4C" 
                      class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                       onerror="this.onerror=null; this.src='../assets/images/launch-placeholder.png';">
                    <div class="absolute top-3 right-3">
                        <span class="px-3 py-1 bg-yellow-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                            TBC
                        </span>
                    </div>
                </div>  ذ   
                
                
                <div class="p-5">
                    <div class="mb-3">
                        <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                           ${allLaunches[i].name}
                        </h4>
                        <p class="text-sm text-slate-400 flex items-center gap-2">
                            <i class="text-xs" data-fa-i2svg=""><svg class="svg-inline--fa fa-building" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="building" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M48 0C21.5 0 0 21.5 0 48V464c0 26.5 21.5 48 48 48h96V432c0-26.5 21.5-48 48-48s48 21.5 48 48v80h96c26.5 0 48-21.5 48-48V48c0-26.5-21.5-48-48-48H48zM64 240c0-8.8 7.2-16 16-16h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H80c-8.8 0-16-7.2-16-16V240zm112-16h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H176c-8.8 0-16-7.2-16-16V240c0-8.8 7.2-16 16-16zm80 16c0-8.8 7.2-16 16-16h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H272c-8.8 0-16-7.2-16-16V240zM80 96h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H80c-8.8 0-16-7.2-16-16V112c0-8.8 7.2-16 16-16zm80 16c0-8.8 7.2-16 16-16h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H176c-8.8 0-16-7.2-16-16V112zM272 96h32c8.8 0 16 7.2 16 16v32c0 8.8-7.2 16-16 16H272c-8.8 0-16-7.2-16-16V112c0-8.8 7.2-16 16-16z"></path></svg></i>
                         ${allLaunches[i].image?.credit ?? "Unknown Agency"}

                           
                        </p>
                    </div>
                    
                    <div class="space-y-2 mb-4">
                        <div class="flex items-center gap-2 text-sm">
                            <i class="text-slate-500 w-4" data-fa-i2svg=""><svg class="svg-inline--fa fa-calendar" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="calendar" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M96 32V64H48C21.5 64 0 85.5 0 112v48H448V112c0-26.5-21.5-48-48-48H352V32c0-17.7-14.3-32-32-32s-32 14.3-32 32V64H160V32c0-17.7-14.3-32-32-32S96 14.3 96 32zM448 192H0V464c0 26.5 21.5 48 48 48H400c26.5 0 48-21.5 48-48V192z"></path></svg></i>
                              <span class="text-slate-300">${formatDate2(allLaunches[i].net)}</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm">
                            <i class="text-slate-500 w-4" data-fa-i2svg=""><svg class="svg-inline--fa fa-clock" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="clock" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 0a256 256 0 1 1 0 512A256 256 0 1 1 256 0zM232 120V256c0 8 4 15.5 10.7 20l96 64c11 7.4 25.9 4.4 33.3-6.7s4.4-25.9-6.7-33.3L280 243.2V120c0-13.3-10.7-24-24-24s-24 10.7-24 24z"></path></svg></i>
                            <span class="text-slate-300">${formatLaunchTimeUTC(allLaunches[i].net)}</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm">
                            <i class="text-slate-500 w-4" data-fa-i2svg=""><svg class="svg-inline--fa fa-rocket" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="rocket" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M156.6 384.9L125.7 354c-8.5-8.5-11.5-20.8-7.7-32.2c3-8.9 7-20.5 11.8-33.8L24 288c-8.6 0-16.6-4.6-20.9-12.1s-4.2-16.7 .2-24.1l52.5-88.5c13-21.9 36.5-35.3 61.9-35.3l82.3 0c2.4-4 4.8-7.7 7.2-11.3C289.1-4.1 411.1-8.1 483.9 5.3c11.6 2.1 20.6 11.2 22.8 22.8c13.4 72.9 9.3 194.8-111.4 276.7c-3.5 2.4-7.3 4.8-11.3 7.2v82.3c0 25.4-13.4 49-35.3 61.9l-88.5 52.5c-7.4 4.4-16.6 4.5-24.1 .2s-12.1-12.2-12.1-20.9V380.8c-14.1 4.9-26.4 8.9-35.7 11.9c-11.2 3.6-23.4 .5-31.8-7.8zM384 168a40 40 0 1 0 0-80 40 40 0 1 0 0 80z"></path></svg></i>
                            <span class="text-slate-300">${allLaunches[i].rocket.configuration.name}</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm">
                            <i class="text-slate-500 w-4" data-fa-i2svg=""><svg class="svg-inline--fa fa-location-dot" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="location-dot" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"></path></svg></i>
                            <span class="text-slate-300 line-clamp-1">${allLaunches[i].pad.location.name}</span>
                        </div>
                    </div>
                    
                    <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                        <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                            Details
                        </button>
                        <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                            <i data-fa-i2svg=""><svg class="svg-inline--fa fa-heart" aria-hidden="true" focusable="false" data-prefix="far" data-icon="heart" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M225.8 468.2l-2.5-2.3L48.1 303.2C17.4 274.7 0 234.7 0 192.8v-3.3c0-70.4 50-130.8 119.2-144C158.6 37.9 198.9 47 231 69.6c9 6.4 17.4 13.8 25 22.3c4.2-4.8 8.7-9.2 13.5-13.3c3.7-3.2 7.5-6.2 11.5-9c0 0 0 0 0 0C313.1 47 353.4 37.9 392.8 45.4C462 58.6 512 119.1 512 189.5v3.3c0 41.9-17.4 81.9-48.1 110.4L288.7 465.9l-2.5 2.3c-8.2 7.6-19 11.9-30.2 11.9s-22-4.2-30.2-11.9zM239.1 145c-.4-.3-.7-.7-1-1.1l-17.8-20c0 0-.1-.1-.1-.1c0 0 0 0 0 0c-23.1-25.9-58-37.7-92-31.2C81.6 101.5 48 142.1 48 189.5v3.3c0 28.5 11.9 55.8 32.8 75.2L256 430.7 431.2 268c20.9-19.4 32.8-46.7 32.8-75.2v-3.3c0-47.3-33.6-88-80.1-96.9c-34-6.5-69 5.4-92 31.2c0 0 0 0-.1 .1s0 0-.1 .1l-17.8 20c-.3 .4-.7 .7-1 1.1c-4.5 4.5-10.6 7-16.9 7s-12.4-2.5-16.9-7z"></path></svg></i>
                        </button>
                    </div>
                </div>
            </div>`
  }
  launches_grid.innerHTML=cartona;

}
launchesMethod();

//*if click on todayPage
today_in_space_link.addEventListener("click", function () {
  today_in_space.classList.remove("hidden");
  launches.classList.add("hidden");
  planets.classList.add("hidden");
  launches_link.classList.remove(
    "bg-blue-500/10",
    "text-blue-400",
    "text-slate-300"
  );
  planets_link.classList.remove(
    "bg-blue-500/10",
    "text-blue-400",
    "text-slate-300"
  );
  today_in_space_link.classList.remove("text-slate-300");
  today_in_space_link.classList.add("bg-blue-500/10", "text-blue-400");
});
//*if click on PlanetsPage
planets_link.addEventListener("click", function () {
  planets.classList.remove("hidden");
  launches.classList.add("hidden");
  today_in_space.classList.add("hidden");

  launches_link.classList.remove(
    "bg-blue-500/10",
    "text-blue-400",
    "text-slate-300"
  );
  today_in_space_link.classList.remove(
    "bg-blue-500/10",
    "text-blue-400",
    "text-slate-300"
  );
  planets_link.classList.remove("text-slate-300");

  planets_link.classList.add("bg-blue-500/10", "text-blue-400");
});
//*if click on Launches
launches_link.addEventListener("click", function () {
  launches.classList.remove("hidden");
  today_in_space.classList.add("hidden");
  planets.classList.add("hidden");

  today_in_space_link.classList.remove(
    "bg-blue-500/10",
    "text-blue-400",
    "text-slate-300"
  );
  planets_link.classList.remove(
    "bg-blue-500/10",
    "text-blue-400",
    "text-slate-300"
  );
  launches_link.classList.remove("text-slate-300");

  launches_link.classList.add("bg-blue-500/10", "text-blue-400");
});
function formatDate(dateString) {
  let date2 = new Date(dateString);

  return date2.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
//* func that return date (month(only 3letter)-dd-yyyy)
function formatDate2(dateString) {
  let date2 = new Date(dateString);
  return date2.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}