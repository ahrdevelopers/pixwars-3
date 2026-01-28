pc.script.createLoadingScreen(function (app) {
    var showSplash = function () {
        // splash wrapper
        var wrapper = document.createElement('div');
        wrapper.id = 'application-splash-wrapper';
        document.body.appendChild(wrapper);

        // splash
        var splash = document.createElement('div');
        splash.id = 'application-splash';
        wrapper.appendChild(splash);
        splash.style.display = 'none';

        var logo = document.createElement('img');
        logo.src = ASSET_PREFIX + 'logo.png';
        splash.appendChild(logo);

        logo.onload = function () {
            splash.style.display = 'block';
        };

        var container = document.createElement('div');
        container.id = 'progress-bar-container';
        splash.appendChild(container);

        var bar = document.createElement('div');
        bar.id = 'progress-bar';
        container.appendChild(bar);
    };

    var hideSplash = function () {
        var splash = document.getElementById('application-splash-wrapper');
        splash.parentElement.removeChild(splash);
    };

    var setProgress = function (value) {
        var bar = document.getElementById('progress-bar');
        if (bar) {
            value = Math.min(1, Math.max(0, value));
            bar.style.width = value * 100 + '%';
        }
    };

    var createCss = function () {
        var css = [
            'body {',
            '    background-color: #7c4600;',
            '}',
            '',
            '#application-splash-wrapper {',
            '    position: absolute;',
            '    top: 0;',
            '    left: 0;',
            '    height: 100%;',
            '    width: 100%;',
            '    background-color: #2a2a2d;',
            '}',
            '',
            '#application-splash {',
            '    position: absolute;',
            '    top: 50%;',
            '    left: 50%;',
            '    transform: translate(-50%, -50%);',
            '    text-align: center;',
            '}',
            '',
            '#application-splash img {',
            '    width: 70%;', // Tamaño del logo por defecto
            '    max-width: 400px;', // Máximo ancho del logo
            '    height: auto;', // Mantiene la relación de aspecto
            '}',
            '',
            '#progress-bar-container {',
            '    margin: 20px auto 0 auto;', // Ajusta el margen para la barra de progreso
            '    height: 6px;',
            '    width: 80%;', // Ajusta el ancho de la barra de progreso
            '    background-color: #616167;',
            '}',
            '',
            '#progress-bar {',
            '    width: 0%;',
            '    height: 100%;',
            '    background-color: #C8C8C8;',
            '}',
            '',
            'input::placeholder {',
            '    color: #595959;',
            '}',
            '@media (max-width: 480px) {',
            '    #application-splash {',
            '        top: 50%;', // Ajusta la posición vertical en pantallas pequeñas
            '        left: 50%;', // Centra el contenedor en pantallas pequeñas
            '        transform: translate(-50%, -50%);',
            '    }',
            '    #progress-bar-container {',
            '        width: 90%;', // Ajusta el ancho de la barra de progreso para pantallas pequeñas
            '    }',
            '    #application-splash img {',
            '        width: 60%;', // Tamaño del logo en pantallas pequeñas
            '    }',
            '}',
            '@media (orientation: landscape) {',
            '    #application-splash img {',
            '        width: 65%;', // Tamaño del logo en modo horizontal
            '    }',
            '}'
        ].join('\n');

        var style = document.createElement('style');
        style.type = 'text/css';
        if (style.styleSheet) {
            style.styleSheet.cssText = css;
        } else {
            style.appendChild(document.createTextNode(css));
        }

        document.head.appendChild(style);
    };

    createCss();
    showSplash();

    app.on('preload:end', function () {
        app.off('preload:progress');
    });
    app.on('preload:progress', setProgress);
    app.on('start', hideSplash);
});
