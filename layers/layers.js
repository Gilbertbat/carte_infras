var wms_layers = [];

var format_communes_bf_0 = new ol.format.GeoJSON();
var features_communes_bf_0 = format_communes_bf_0.readFeatures(json_communes_bf_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_communes_bf_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_communes_bf_0.addFeatures(features_communes_bf_0);
var lyr_communes_bf_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_communes_bf_0, 
                style: style_communes_bf_0,
                popuplayertitle: 'communes_bf',
                interactive: true,
                title: '<img src="styles/legend/communes_bf_0.png" /> communes_bf'
            });
var format_dgot1_1 = new ol.format.GeoJSON();
var features_dgot1_1 = format_dgot1_1.readFeatures(json_dgot1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_dgot1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_dgot1_1.addFeatures(features_dgot1_1);
var lyr_dgot1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_dgot1_1, 
                style: style_dgot1_1,
                popuplayertitle: 'dgot1',
                interactive: true,
                title: '<img src="styles/legend/dgot1_1.png" /> dgot1'
            });

lyr_communes_bf_0.setVisible(true);lyr_dgot1_1.setVisible(true);
var layersList = [lyr_communes_bf_0,lyr_dgot1_1];
lyr_communes_bf_0.set('fieldAliases', {'fid': 'fid', 'code_com': 'code_com', 'nom': 'nom', 'province': 'province', });
lyr_dgot1_1.set('fieldAliases', {'Région': 'Région', 'province': 'province', 'Région_1': 'Région_1', 'Commune': 'Commune', 'Arrondissement': 'Arrondissement', 'Villages': 'Villages', 'Nom de Infrastructures': 'Nom de Infrastructures', 'Nom complet de l\'infrastructure': 'Nom complet de l\'infrastructure', 'Categorie Infrastructure': 'Categorie Infrastructure', 'Etat infrastructure': 'Etat infrastructure', 'Accessibilite physique': 'Accessibilite physique', 'Fonctionnalite': 'Fonctionnalite', 'Materiaux_construction': 'Materiaux_construction', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Altitude': 'Altitude', 'Précision': 'Précision', 'Sources financement': 'Sources financement', 'Disponibilité électricité': 'Disponibilité électricité', 'Disponibilité eau potable': 'Disponibilité eau potable', });
lyr_communes_bf_0.set('fieldImages', {'fid': 'TextEdit', 'code_com': 'TextEdit', 'nom': 'TextEdit', 'province': 'TextEdit', });
lyr_dgot1_1.set('fieldImages', {'Région': '', 'province': '', 'Région_1': '', 'Commune': '', 'Arrondissement': '', 'Villages': '', 'Nom de Infrastructures': '', 'Nom complet de l\'infrastructure': '', 'Categorie Infrastructure': '', 'Etat infrastructure': '', 'Accessibilite physique': '', 'Fonctionnalite': '', 'Materiaux_construction': '', 'Latitude': '', 'Longitude': '', 'Altitude': '', 'Précision': '', 'Sources financement': '', 'Disponibilité électricité': '', 'Disponibilité eau potable': '', });
lyr_communes_bf_0.set('fieldLabels', {'fid': 'inline label - always visible', 'code_com': 'inline label - always visible', 'nom': 'inline label - always visible', 'province': 'no label', });
lyr_dgot1_1.set('fieldLabels', {'Région': 'inline label - always visible', 'province': 'inline label - always visible', 'Région_1': 'inline label - always visible', 'Commune': 'no label', 'Arrondissement': 'no label', 'Villages': 'no label', 'Nom de Infrastructures': 'inline label - always visible', 'Nom complet de l\'infrastructure': 'inline label - always visible', 'Categorie Infrastructure': 'no label', 'Etat infrastructure': 'no label', 'Accessibilite physique': 'no label', 'Fonctionnalite': 'no label', 'Materiaux_construction': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Altitude': 'no label', 'Précision': 'no label', 'Sources financement': 'no label', 'Disponibilité électricité': 'no label', 'Disponibilité eau potable': 'no label', });
lyr_dgot1_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});