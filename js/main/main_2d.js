"use strict";

import "../../js/leaflet.js";
import "../../js/layers.js";
import "../../js/plugins/leaflet.fullscreen.js";
import "../../js/plugins/leaflet.mapSelector.js";
import "../../js/plugins/leaflet.zoom.js";
import "../../js/plugins/leaflet.plane.js";
import "../../js/plugins/leaflet.position.js";
import "../../js/plugins/leaflet.displays.js";
import "../../js/plugins/leaflet.urllayers.js";
import "../../js/plugins/leaflet.rect.js";
import "../../js/plugins/leaflet.clickcopy.js";
import "../../js/plugins/leaflet.maplabels.js";
import "../../js/plugins/leaflet-geoman.js";
import {current_mapversion_2d} from "../../current_mapversion.js";

import plot_map_labels from "../../js/plugins/leaflet.labels.js";
window.plot_map_labels = plot_map_labels;



void (function (global) {
    const e = (t, params) => {
        const el = document.createElement(t);
        if (t === 'input') {
            el.autocomplete = 'off';
        }
        if (params !== undefined) {
            if (params.text) {
                el.textContent = params.text;
            } else if (params.html) {
                el.innerHTML = params.html;
            }
            if (params.class) {
                el.className = params.class;
            }
            if (params.id) {
                el.id = params.id;
            }
            if (params.attr) {
                for (let [k, v] of Object.entries(params.attr)) {
                    el.setAttribute(k, v);
                }
            }
            if (params.prepend) {
                el.prepend(...params.prepend);
            }
            if (params.append) {
                el.append(...params.append);
            }
            if (params.on) {
                for (const k of Object.keys(params.on)) {
                    const evs = k.split(' ');
                    for (const ev of evs) {
                        el.addEventListener(ev, params.on[k]);
                    }
                }
            }
        }
        return el;
    };
    let runescape_map = (global.runescape_map = L.gameMap("map", {
        maxBounds: [
            [-1000, -1000],
            [12800 + 1000, 12800 + 1000],
        ],
        maxBoundsViscosity: 0.5,

        customZoomControl: true,
        fullscreenControl: true,
        planeControl: true,
        positionControl: true,
        messageBox: true,
        rect: true,
        initialMapId: -1,
        plane: 0,
        x: 3200,
        y: 3200,
        minPlane: 0,
        maxPlane: 3,
        minZoom: -4,
        maxZoom: 4,
        doubleClickZoom: false,
        baseMaps: `https://maps.runescape.wiki/rs/versions/${current_mapversion_2d}/basemaps.json`,
        loadMapData: true,
        showMapBorder: true,
        enableUrlLocation: true,
    }));

    L.control.display
        .objects({
            folder: "data_rs3",
            displayLayer: L.objects,
        })
        .addTo(runescape_map);

    L.control.display
        .npcs({
            folder: "data_rs3",
        })
        .addTo(runescape_map);

    L.control.display.pathfinder().addTo(runescape_map);

    L.tileLayer
        .main(`https://maps.runescape.wiki/rs/versions/${current_mapversion_2d}/map_squares/{mapId}/{zoom}/{plane}_{x}_{y}.png`, {
            minZoom: -4,
            maxNativeZoom: 3,
            maxZoom: 5,
        })
        .addTo(runescape_map)
        .bringToBack();

    var icon_squares = L.tileLayer.main(`https://maps.runescape.wiki/rs/versions/${current_mapversion_2d}/map_icon_squares/{mapId}/{zoom}/{plane}_{x}_{y}.png`, {
        minZoom: -4,
        maxNativeZoom: 3,
        maxZoom: 5,
    });

    var areas = L.tileLayer.main("layers_rs3/areas_squares/{mapId}/{zoom}/{plane}_{x}_{y}.png", {
        minZoom: -4,
        maxNativeZoom: 2,
        maxZoom: 5,
    });

    var shadow = L.tileLayer.main("layers_rs3/shadow_squares/{mapId}/{zoom}/{plane}_{x}_{y}.png", {
        minZoom: -4,
        maxNativeZoom: 2,
        maxZoom: 5,
        errorTileUrl: "layers/shadow_squares/shadow_tile.png",
    });

    var grid = L.grid({
        bounds: [
            [0, 0],
            [12800, 6400],
        ],
    });

    var zones = L.tileLayer.main("layers_rs3/zonemap_squares/{mapId}/{zoom}_0_{x}_{y}.png", {
        minZoom: -4,
        maxNativeZoom: 2,
        maxZoom: 4,
    });

    var watery = L.tileLayer.main("layers_rs3/watery_squares/{mapId}/{zoom}/{plane}_{x}_{y}.png", {
        minZoom: -4,
        maxNativeZoom: 2,
        maxZoom: 5,
    });

    var teleports = L.teleports({
        API_KEY: "AIzaSyBrYT0-aS9VpW2Aenm-pJ2UCUhih8cZ4g8",
        SHEET_ID: "1ZjKyAMUWa1qxFvBnmXwofNkRBkVfsizoGwp6rZylXXM",
        minZoom: -3,
        filterFn: (item) => item.type === "teleport",
    });

    var transports = L.teleports({
        API_KEY: "AIzaSyBrYT0-aS9VpW2Aenm-pJ2UCUhih8cZ4g8",
        SHEET_ID: "1ZjKyAMUWa1qxFvBnmXwofNkRBkVfsizoGwp6rZylXXM",
        minZoom: -3,
        filterFn: (item) => item.type !== "teleport",
    });

    let labels = L.maplabelGroup({
        API_KEY: "AIzaSyBrYT0-aS9VpW2Aenm-pJ2UCUhih8cZ4g8",
        SHEET_ID: "1apnt91ud4GkWsfuxJTXdhrGjyGFL0hNz6jYDED3abX0",
    });

    L.control.layers
        .urlParam(
            {},
            {
                Labels: labels,
                Icons: icon_squares,
                Areas: areas,
                "Areas (inverted)": shadow,
                Grid: grid,
                "Map zones": zones,
                Teleports: teleports,
                Transports: transports,
                "0x2": watery,
            },
            {
                collapsed: true,
                position: "bottomright",
            }
        )
        .addTo(runescape_map);
    runescape_map.pm.addControls({  
        position: 'topleft',  
        drawCircleMarker: false,
        drawCircle: false,
        drawText: false,
        cutPolygon: false,
        rotateMode: false,
        removalMode: true
    });
    runescape_map.pm.Toolbar.createCustomControl({
        name: "copy-polys",
        block: "custom",
        title: "Copy custom lines",
        className: "leaflet-pm-icons-copy",
        actions: [
            {
                text: "Copy polygons as json",
                onClick: (e)=>{
                    const shapes = runescape_map.pm.getGeomanDrawLayers();
                    const out = [];
                    for (const shape of shapes) {
                        const s = {
                            coords: shape.getLatLngs ? shape.getLatLngs() : shape.getLatLng(),
                            shape: shape._gazmap_shape
                        };
                        const name = shape._gazmap_input;
                        if (name) {
                            s.name = name.value;
                        }
                        out.push(s);
                    }
                    console.log('EXPORT', out)
                    prompt("Here is your JSON, please copy it:", JSON.stringify(out));
                },
                name: "copy-polys-action"
            }
        ]

    });
    runescape_map.pm.Toolbar.createCustomControl({
        name: "import-polys",
        block: "custom",
        title: "Import custom lines",
        className: "leaflet-pm-icons-import",
        actions: [
            {
                text: "Import polygons from json",
                onClick: (e)=>{
                    const txt = prompt("Please paste your JSON here");
                    let val;
                    try {
                        val = JSON.parse(txt);
                    } catch {
                        alert('Invalid JSON provided');
                        return;
                    }
                    for (const shape of val) {
                        if (shape.shape && shape.coords) {
                            let leafletshape;
                            switch (shape.shape) {
                                case 'Rectangle':
                                case 'Marker':
                                case 'Polygon':
                                    leafletshape = shape.shape.toLowerCase();
                                    break;
                                case 'Line':
                                    leafletshape = 'polyline';
                                    break;
                            }
                            if (leafletshape) {
                                const layer = L[leafletshape](shape.coords);
                                layer._drawnByGeoman = true;
                                layer._gazmap_name = shape.name;
                                layer.addTo(runescape_map.pm._getContainingLayer());
                                runescape_map.pm.Draw[shape.shape]._fireCreate(layer);
                            }

                        }
                    }

                },
                name: "import-polys-action"
            }
        ]

    });
    runescape_map.on('pm:create', ev=>{
        console.log('pm:create', ev);
        ev.layer._gazmap_shape = ev.shape; //attach shape for exporting
        ev.layer.bindPopup(layer=>{
            console.log('layer', layer);
            let ltlg;
            try {
                ltlg = layer.getLatLngs();
            } catch (ex) {
                ltlg = [layer.getLatLng()];
            }
            if (ltlg.length === 1 && Array.isArray(ltlg[0])) ltlg = ltlg[0];
            console.log('getLatLngs', ltlg);
            const input = e('input', {class:'gazmap-poly-name', attr:{name:`gazmap-poly-name-id${ev.layer._leaflet_id}`, id:`gazmap-poly-name-id${ev.layer._leaflet_id}`, type:'text'}});
            if (ev.layer._gazmap_name) input.value = ev.layer._gazmap_name;
            ev.layer._gazmap_input = input;
            const ul = e('ul')
            const str2 = [];
            for (const ll of ltlg) {
                ul.append(e('li', {text: `${ll.lng}, ${ll.lat}`}));
                str2.push(`${ll.lng},${ll.lat}`);
            }
            const wrapper = e('div', {
                class: 'gazmap-popup',
                append: [
                    e('label', {text:'Name:', attr:{for:`gazmap-poly-name-id${ev.layer._leaflet_id}`}}),
                    input,
                    e('br'),
                    'Points:',
                    ul,
                    'For templates:',
                    e('br'),
                    e('span', {class:'gazmap-code', text:str2.join(';')})
                ]
            });
            return wrapper;
        });
    });
})(this || window);
