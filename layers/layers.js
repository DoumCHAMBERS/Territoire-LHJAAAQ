var wms_layers = [];


    var projection_BDGA1M_Carte_Generale_Couleur_0 = ol.proj.get('EPSG:3857');
    var projectionExtent_BDGA1M_Carte_Generale_Couleur_0 = projection_BDGA1M_Carte_Generale_Couleur_0.getExtent();
    var size_BDGA1M_Carte_Generale_Couleur_0 = ol.extent.getWidth(projectionExtent_BDGA1M_Carte_Generale_Couleur_0) / 256;
    var resolutions_BDGA1M_Carte_Generale_Couleur_0 = new Array(14);
    var matrixIds_BDGA1M_Carte_Generale_Couleur_0 = new Array(14);
    for (var z = 0; z < 14; ++z) {
        // generate resolutions and matrixIds arrays for this WMTS
        resolutions_BDGA1M_Carte_Generale_Couleur_0[z] = size_BDGA1M_Carte_Generale_Couleur_0 / Math.pow(2, z);
        matrixIds_BDGA1M_Carte_Generale_Couleur_0[z] = z;
    }
    var lyr_BDGA1M_Carte_Generale_Couleur_0 = new ol.layer.Tile({
                            source: new ol.source.WMTS(({
                                url: "https://servicesmatriciels.mern.gouv.qc.ca/erdas-iws/ogc/wmts/Cartes_Images?SERVICE=WMTS&REQUEST=GetCapabilities",
                                attributions: ' ',
                                "layer": "BDGA-1M_Carte_Generale_Couleur",
                                "TILED": "true",
             matrixSet: 'EPSG:3857',
             format: 'image/png',
              projection: projection_BDGA1M_Carte_Generale_Couleur_0,
              tileGrid: new ol.tilegrid.WMTS({
                origin: ol.extent.getTopLeft(projectionExtent_BDGA1M_Carte_Generale_Couleur_0),
                resolutions: resolutions_BDGA1M_Carte_Generale_Couleur_0,
                matrixIds: matrixIds_BDGA1M_Carte_Generale_Couleur_0
              }),
              style: 'default',
              wrapX: true,
                                "VERSION": "1.0.0",
                            })),
                            title: 'BDGA-1M_Carte_Generale_Couleur',
                            opacity: 1.0,
                            
                            
                          });
var format_quipesdelaLHJAAAQ_1 = new ol.format.GeoJSON();
var features_quipesdelaLHJAAAQ_1 = format_quipesdelaLHJAAAQ_1.readFeatures(json_quipesdelaLHJAAAQ_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_quipesdelaLHJAAAQ_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_quipesdelaLHJAAAQ_1.addFeatures(features_quipesdelaLHJAAAQ_1);
var lyr_quipesdelaLHJAAAQ_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_quipesdelaLHJAAAQ_1, 
                style: style_quipesdelaLHJAAAQ_1,
                popuplayertitle: 'Équipes de la LHJAAAQ',
                interactive: true,
    title: 'Équipes de la LHJAAAQ<br />\
    <img src="styles/legend/quipesdelaLHJAAAQ_1_0.png" /> Braves de Valleyfield<br />\
    <img src="styles/legend/quipesdelaLHJAAAQ_1_1.png" /> Cobras de Terrebonne<br />\
    <img src="styles/legend/quipesdelaLHJAAAQ_1_2.png" /> Collège-Français de Longueuil<br />\
    <img src="styles/legend/quipesdelaLHJAAAQ_1_3.png" /> Condors du Cégep Beauce-Appalaches<br />\
    <img src="styles/legend/quipesdelaLHJAAAQ_1_4.png" /> Everest de la Côte-du-Sud<br />\
    <img src="styles/legend/quipesdelaLHJAAAQ_1_5.png" /> Indigo de Granby<br />\
    <img src="styles/legend/quipesdelaLHJAAAQ_1_6.png" /> Nomad de Gatineau<br />\
    <img src="styles/legend/quipesdelaLHJAAAQ_1_7.png" /> Panthères de Saint-Jérôme<br />\
    <img src="styles/legend/quipesdelaLHJAAAQ_1_8.png" /> Phéonix de Montréal<br />\
    <img src="styles/legend/quipesdelaLHJAAAQ_1_9.png" /> Prédateurs de Joliette<br />\
    <img src="styles/legend/quipesdelaLHJAAAQ_1_10.png" /> Prime de Laval<br />\
    <img src="styles/legend/quipesdelaLHJAAAQ_1_11.png" /> Rangers de Montréal<br />\
    <img src="styles/legend/quipesdelaLHJAAAQ_1_12.png" /> Titan de Princeville<br />\
    <img src="styles/legend/quipesdelaLHJAAAQ_1_13.png" /> Libre<br />' });
var format_Limitesadministratives_2 = new ol.format.GeoJSON();
var features_Limitesadministratives_2 = format_Limitesadministratives_2.readFeatures(json_Limitesadministratives_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Limitesadministratives_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Limitesadministratives_2.addFeatures(features_Limitesadministratives_2);
var lyr_Limitesadministratives_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Limitesadministratives_2, 
                style: style_Limitesadministratives_2,
                popuplayertitle: 'Limites administratives',
                interactive: true,
                title: '<img src="styles/legend/Limitesadministratives_2.png" /> Limites administratives'
            });

lyr_BDGA1M_Carte_Generale_Couleur_0.setVisible(true);lyr_quipesdelaLHJAAAQ_1.setVisible(true);lyr_Limitesadministratives_2.setVisible(true);
var layersList = [lyr_BDGA1M_Carte_Generale_Couleur_0,lyr_quipesdelaLHJAAAQ_1,lyr_Limitesadministratives_2];
lyr_quipesdelaLHJAAAQ_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'EQUIPE_ALL': 'EQUIPE_ALL', 'geom_Length': 'geom_Length', 'geom_Area': 'geom_Area', });
lyr_Limitesadministratives_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'MUS_NM_MUN': 'MUS_NM_MUN', 'MUS_NM_MRC': 'MUS_NM_MRC', 'MUS_NM_REG': 'MUS_NM_REG', 'EQUIPE': 'EQUIPE', 'ARS_NM_ARR': 'ARS_NM_ARR', 'EQUIPE_1': 'EQUIPE', 'MRS_NM_MRC': 'MRS_NM_MRC', 'EQUIPE_12': 'EQUIPE', 'geom_Length': 'geom_Length', 'geom_Area': 'geom_Area', 'EQUIPE_ALL': 'EQUIPE_ALL', });
lyr_quipesdelaLHJAAAQ_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'EQUIPE_ALL': 'TextEdit', 'geom_Length': 'TextEdit', 'geom_Area': 'TextEdit', });
lyr_Limitesadministratives_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'MUS_NM_MUN': 'TextEdit', 'MUS_NM_MRC': 'TextEdit', 'MUS_NM_REG': 'TextEdit', 'EQUIPE': 'TextEdit', 'ARS_NM_ARR': 'TextEdit', 'EQUIPE_1': 'TextEdit', 'MRS_NM_MRC': 'TextEdit', 'EQUIPE_12': 'TextEdit', 'geom_Length': 'TextEdit', 'geom_Area': 'TextEdit', 'EQUIPE_ALL': 'TextEdit', });
lyr_quipesdelaLHJAAAQ_1.set('fieldLabels', {'OBJECTID': 'hidden field', 'EQUIPE_ALL': 'header label - always visible', 'geom_Length': 'hidden field', 'geom_Area': 'hidden field', });
lyr_Limitesadministratives_2.set('fieldLabels', {'OBJECTID': 'hidden field', 'MUS_NM_MUN': 'inline label - always visible', 'MUS_NM_MRC': 'hidden field', 'MUS_NM_REG': 'hidden field', 'EQUIPE': 'hidden field', 'ARS_NM_ARR': 'hidden field', 'EQUIPE_1': 'hidden field', 'MRS_NM_MRC': 'hidden field', 'EQUIPE_12': 'hidden field', 'geom_Length': 'hidden field', 'geom_Area': 'hidden field', 'EQUIPE_ALL': 'hidden field', });
lyr_Limitesadministratives_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});