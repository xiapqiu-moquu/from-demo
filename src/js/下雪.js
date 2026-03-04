Config.navigation.override = function (dest) {
  var pageTags = Story.get(dest).tags;  
  var isSnowEvent = pageTags.includes("snow");
  
  if (isSnowEvent) {
       let snowContainer = document.querySelector('.snow-container');
      
      if (!snowContainer) {
          snowContainer = document.createElement('div');
          snowContainer.classList.add('snow-container');
          document.body.appendChild(snowContainer); 
      }
    
      function createSnowflake() {
          const snowflake = document.createElement('div');
          const size = Math.random() * 10 + 5; 
          const duration = Math.random() * 3 + 3; 
          const xOffset = Math.random() * 100 - 50;   
          const delay = Math.random() * 0; 

          snowflake.classList.add('snowflake');
          snowflake.style.width = `${size}px`;
          snowflake.style.height = `${size}px`;
          snowflake.style.animationDuration = `${duration}s`;
          snowflake.style.animationDelay = `${delay}s`;
          snowflake.style.left = `${Math.random() * 100}vw`; 
          snowflake.style.top = `${-size}px`; 
          snowflake.style.setProperty('--x', `${xOffset}vw`);
          snowContainer.appendChild(snowflake);
          snowflake.addEventListener('animationiteration', () => {
          snowflake.remove();
          });
      }
      setInterval(createSnowflake, 300);//几毫秒下一个，多大的雪就改这
    }else {
        let snowContainer = document.querySelector('.snow-container');
        if (snowContainer) {
            snowContainer.remove(); 
        }
    }

    return dest;
};