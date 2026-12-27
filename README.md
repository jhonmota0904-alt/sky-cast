# Sky Cast

A web page to see the current weather of cities around the world

## Project Demonstration

![app gif](docs/gif_1.gif)

## Screenshots

![Screenshot 1](docs/screenshot_1.png)
![Screenshot 2](docs/screenshot_2.png)

## Tech Stack

- HTML, CSS and JavaScript vanilla
- Open Weather Map (geocoding + current weather)
- Country Flags Api (flag)
- Font Awesome (icons)

## API Key Note

The API key resides on the client side due to frontend-only limitations. The `config.js` file is included in `.gitignore`. For production, the recommended approach is to use a proxy (serverless) to hide the API key.

## Features

- Search by name (geocoding + weather)
- Shows city, country (`Intl.DisplayNames`)
- Current, minimum, and maximum temperature (`min/max` hidden when equal)
- Sky condition (icon + description)
- Humidity and wind speed
- Dynamic background based on weather conditions
- Error toast for invalid city / API error
- 8-second timeout for API calls
- Loading state (button disabled during search)
- Information hidden before the first search

## Run Locally

Clone the project from GitHub

```bash
git clone https://github.com/jhonmota0904-alt/sky-cast
cd sky-cast
```

Create an account in [OpenWeather](https://openweathermap.org/) and generate an API key

Copy `src/js/config.example.js` to `src/js/config.js` and fill `OPEN_WEATHER_KEY` with your key:

```bash
cp src/js/config.example.js src/js/config.js
# then edit src/js/config.js
```

Run `index.html` using a local server  
(do not open index.html directly via file:// - fetch has restrictions under file://)
Ex: `npx serve` or `python -m http.server` or the Live Server extensions from VS Code

## Structure

```
sky-cast/
|-- index.html
|-- docs/                       # gif / screenshots
|-- src/
|   |-- css/style.css
|   |-- img/                    # backgrounds per climate
|   `-- js/
|       |-- config.example.js   # API key template (versioned)
|       |-- config.js           # real key (gitignored)
|       |-- notifications.js    # toast
|       |-- apis.js             # OpenWeather calls + timeout
|       |-- main.js             # orchestration geocoding -> weather
|       `-- ui.js               # DOM, render, events
|-- LICENSE
|-- README.md
`-- .gitignore
```
## Architectural decisions / What I learned

- I added `config.js` to `.gitignore` to avoid exposing my API key in the repository, and I included `config.example.js` under version control as a structural template to make local setup easier for other developers.
- I set an 8-second limit with `AbortController` to abort stalled requests and prevent the interface from waiting indefinitely for an API response.
- I used `textContent`/`replaceChildren` instead of `innerHTML` to prevent `XSS` attacks and improve cybersecurity

## Limitations

- API key is visible in client (frontend-only limitation)
- No automated tests
- Wind unit fixed at m/s
- Only current weather, no forecast 

## Credits

Data: [Open Weather Map](https://openweathermap.org/)  
Flags: [Country Flags API](https://flagsapi.com/#body)  
Icons: [Font Awesome](https://fontawesome.com/)  
Backgrounds: [Unsplash](https://unsplash.com/pt-br)

## Author

**Jhonatan Mota**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/jhonatan-mota-14134744b/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/jhonmota0904-alt)

## License

[MIT](LICENSE)

