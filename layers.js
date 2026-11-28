var wms_layers = [];


    var projection_Luchtfoto_0 = ol.proj.get('EPSG:3857');
    var projectionExtent_Luchtfoto_0 = projection_Luchtfoto_0.getExtent();
    var size_Luchtfoto_0 = ol.extent.getWidth(projectionExtent_Luchtfoto_0) / 256;
    var resolutions_Luchtfoto_0 = new Array(14);
    var matrixIds_Luchtfoto_0 = new Array(14);
    for (var z = 0; z < 14; ++z) {
        // generate resolutions and matrixIds arrays for this WMTS
        resolutions_Luchtfoto_0[z] = size_Luchtfoto_0 / Math.pow(2, z);
        matrixIds_Luchtfoto_0[z] = z;
    }
    var lyr_Luchtfoto_0 = new ol.layer.Tile({
                            source: new ol.source.WMTS(({
                                url: "https://service.pdok.nl//hwh/luchtfotorgb/wmts/v1_0?request=GetCapabilities&service=WMTS",
                                attributions: ' ',
                                "layer": "Actueel_orthoHR",
                                "TILED": "true",
             matrixSet: 'EPSG:3857',
             format: 'image/jpeg',
              projection: projection_Luchtfoto_0,
              tileGrid: new ol.tilegrid.WMTS({
                origin: ol.extent.getTopLeft(projectionExtent_Luchtfoto_0),
                resolutions: resolutions_Luchtfoto_0,
                matrixIds: matrixIds_Luchtfoto_0
              }),
              style: 'default',
              wrapX: true,
                                "VERSION": "1.0.0",
                            })),
                            title: 'Luchtfoto',
                            opacity: 1.0,
                            
                            
                          });
var format_zorgmaatregel_1 = new ol.format.GeoJSON();
var features_zorgmaatregel_1 = format_zorgmaatregel_1.readFeatures(json_zorgmaatregel_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_zorgmaatregel_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_zorgmaatregel_1.addFeatures(features_zorgmaatregel_1);
var lyr_zorgmaatregel_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_zorgmaatregel_1, 
                style: style_zorgmaatregel_1,
                popuplayertitle: 'zorgmaatregel',
                interactive: true,
                title: '<img src="styles/legend/zorgmaatregel_1.png" /> zorgmaatregel'
            });
var format_Gebiedsaanduiding_2 = new ol.format.GeoJSON();
var features_Gebiedsaanduiding_2 = format_Gebiedsaanduiding_2.readFeatures(json_Gebiedsaanduiding_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Gebiedsaanduiding_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Gebiedsaanduiding_2.addFeatures(features_Gebiedsaanduiding_2);
var lyr_Gebiedsaanduiding_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Gebiedsaanduiding_2, 
                style: style_Gebiedsaanduiding_2,
                popuplayertitle: 'Gebiedsaanduiding',
                interactive: true,
                title: '<img src="styles/legend/Gebiedsaanduiding_2.png" /> Gebiedsaanduiding'
            });
var format_Gekozenlozingslocatie_3 = new ol.format.GeoJSON();
var features_Gekozenlozingslocatie_3 = format_Gekozenlozingslocatie_3.readFeatures(json_Gekozenlozingslocatie_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Gekozenlozingslocatie_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Gekozenlozingslocatie_3.addFeatures(features_Gekozenlozingslocatie_3);
var lyr_Gekozenlozingslocatie_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Gekozenlozingslocatie_3, 
                style: style_Gekozenlozingslocatie_3,
                popuplayertitle: 'Gekozen lozingslocatie',
                interactive: true,
                title: '<img src="styles/legend/Gekozenlozingslocatie_3.png" /> Gekozen lozingslocatie'
            });
var group_Lozingscheckgrondwater = new ol.layer.Group({
                                layers: [lyr_Gekozenlozingslocatie_3,],
                                fold: 'open',
                                title: 'Lozingscheck grondwater'});
var group_Basiskaarten = new ol.layer.Group({
                                layers: [lyr_Gebiedsaanduiding_2,],
                                fold: 'open',
                                title: 'Basis kaarten'});
var group_BISinformatie = new ol.layer.Group({
                                layers: [lyr_zorgmaatregel_1,],
                                fold: 'open',
                                title: 'BIS informatie'});
var group_MeldingenDSO = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Meldingen DSO '});
var group_Graven = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Graven'});
var group_Lozingen = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Lozingen'});
var group_Bodemkwaliteitskaarten = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Bodemkwaliteitskaarten'});
var group_Invasieveexoten = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Invasieve exoten'});
var group_Grondverzet = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Grondverzet'});
var group_Beoordelingbodeminformatie = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Beoordeling bodeminformatie'});
var group_AsbestlijdingenHoorn = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Asbestlijdingen Hoorn'});
var group_asbest = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'asbest'});
var group_staalslakken = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '(staal)slakken'});
var group_HistorischebronnenTopotijdreis = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Historische bronnen (Topotijdreis)'});
var group_sloten = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'sloten'});
var group_Verdachteactiviteiten = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Verdachte activiteiten'});
var group_Achtergrondkaarten = new ol.layer.Group({
                                layers: [lyr_Luchtfoto_0,],
                                fold: 'open',
                                title: 'Achtergrond kaarten'});
var group_TopoTijdReis = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'TopoTijdReis'});
var group_Berekeningen = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Berekeningen'});

lyr_Luchtfoto_0.setVisible(true);lyr_zorgmaatregel_1.setVisible(true);lyr_Gebiedsaanduiding_2.setVisible(true);lyr_Gekozenlozingslocatie_3.setVisible(true);
var layersList = [group_Achtergrondkaarten,group_BISinformatie,group_Basiskaarten,group_Lozingscheckgrondwater];
lyr_zorgmaatregel_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'old_id': 'old_id', 'naam': 'naam', 'guid': 'guid', 'sikb_uid': 'sikb_uid', 'sikb_times': 'sikb_times', 'locatie_id': 'locatie_id', 'locatie_na': 'locatie_na', 'locatiecod': 'locatiecod', 'globiscode': 'globiscode', 'gem_code': 'gem_code', 'zorgmaatre': 'zorgmaatre', 'startdatum': 'startdatum', 'dat_start': 'dat_start', 'einddatum': 'einddatum', 'dat_eind': 'dat_eind', 'nazorgduur': 'nazorgduur', 'nazenh_id': 'nazenh_id', 'nazenh_nm': 'nazenh_nm', 'opmerking': 'opmerking', 'nazorgkade': 'nazorgkade', 'cont_typ_i': 'cont_typ_i', 'cont_typ_n': 'cont_typ_n', 'comp_id': 'comp_id', 'comp_naam': 'comp_naam', 'bovenkant': 'bovenkant', 'bovenh_id': 'bovenh_id', 'bovenh_nm': 'bovenh_nm', 'bovref_id': 'bovref_id', 'bovref_nm': 'bovref_nm', 'onderkant': 'onderkant', 'ondenh_id': 'ondenh_id', 'onderh_nm': 'onderh_nm', 'ondref_id': 'ondref_id', 'ondref_nm': 'ondref_nm', 'ovr_grns_i': 'ovr_grns_i', 'ovr_grns_n': 'ovr_grns_n', 'geg_id': 'geg_id', 'gegbhr': 'gegbhr', 'besluit_id': 'besluit_id', 'besluit_nm': 'besluit_nm', 'datum_nw': 'datum_nw', 'dat_mut': 'dat_mut', 'geometry_a': 'geometry_a', 'oppervlakt': 'oppervlakt', 'nazcacode': 'nazcacode', 'eigencode1': 'eigencode1', 'eigencode2': 'eigencode2', 'eigencode3': 'eigencode3', 'gemcod_id': 'gemcod_id', 'gemeenten': 'gemeenten', 'deep_link': 'deep_link', 'restriction_urn': 'restriction_urn', 'restriction_nm': 'restriction_nm', });
lyr_Gebiedsaanduiding_2.set('fieldAliases', {'id': 'id', 'adres': 'adres', 'zaaknummer': 'zaaknummer', });
lyr_Gekozenlozingslocatie_3.set('fieldAliases', {});
lyr_zorgmaatregel_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'old_id': 'Range', 'naam': 'TextEdit', 'guid': 'TextEdit', 'sikb_uid': 'TextEdit', 'sikb_times': 'TextEdit', 'locatie_id': 'Range', 'locatie_na': 'TextEdit', 'locatiecod': 'TextEdit', 'globiscode': 'TextEdit', 'gem_code': 'Range', 'zorgmaatre': 'TextEdit', 'startdatum': 'Range', 'dat_start': 'TextEdit', 'einddatum': 'Range', 'dat_eind': 'TextEdit', 'nazorgduur': 'Range', 'nazenh_id': 'Range', 'nazenh_nm': 'TextEdit', 'opmerking': 'TextEdit', 'nazorgkade': 'TextEdit', 'cont_typ_i': 'Range', 'cont_typ_n': 'TextEdit', 'comp_id': 'Range', 'comp_naam': 'TextEdit', 'bovenkant': 'TextEdit', 'bovenh_id': 'Range', 'bovenh_nm': 'TextEdit', 'bovref_id': 'Range', 'bovref_nm': 'TextEdit', 'onderkant': 'TextEdit', 'ondenh_id': 'Range', 'onderh_nm': 'TextEdit', 'ondref_id': 'Range', 'ondref_nm': 'TextEdit', 'ovr_grns_i': 'Range', 'ovr_grns_n': 'TextEdit', 'geg_id': 'Range', 'gegbhr': 'TextEdit', 'besluit_id': 'Range', 'besluit_nm': 'TextEdit', 'datum_nw': 'DateTime', 'dat_mut': 'DateTime', 'geometry_a': 'TextEdit', 'oppervlakt': 'TextEdit', 'nazcacode': 'TextEdit', 'eigencode1': 'TextEdit', 'eigencode2': 'TextEdit', 'eigencode3': 'TextEdit', 'gemcod_id': 'Range', 'gemeenten': 'TextEdit', 'deep_link': 'TextEdit', 'restriction_urn': '', 'restriction_nm': '', });
lyr_Gebiedsaanduiding_2.set('fieldImages', {'id': 'TextEdit', 'adres': '', 'zaaknummer': '', });
lyr_Gekozenlozingslocatie_3.set('fieldImages', {});
lyr_zorgmaatregel_1.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'old_id': 'no label', 'naam': 'no label', 'guid': 'no label', 'sikb_uid': 'no label', 'sikb_times': 'no label', 'locatie_id': 'no label', 'locatie_na': 'no label', 'locatiecod': 'no label', 'globiscode': 'no label', 'gem_code': 'no label', 'zorgmaatre': 'no label', 'startdatum': 'no label', 'dat_start': 'no label', 'einddatum': 'no label', 'dat_eind': 'no label', 'nazorgduur': 'no label', 'nazenh_id': 'no label', 'nazenh_nm': 'no label', 'opmerking': 'no label', 'nazorgkade': 'no label', 'cont_typ_i': 'no label', 'cont_typ_n': 'no label', 'comp_id': 'no label', 'comp_naam': 'no label', 'bovenkant': 'no label', 'bovenh_id': 'no label', 'bovenh_nm': 'no label', 'bovref_id': 'no label', 'bovref_nm': 'no label', 'onderkant': 'no label', 'ondenh_id': 'no label', 'onderh_nm': 'no label', 'ondref_id': 'no label', 'ondref_nm': 'no label', 'ovr_grns_i': 'no label', 'ovr_grns_n': 'no label', 'geg_id': 'no label', 'gegbhr': 'no label', 'besluit_id': 'no label', 'besluit_nm': 'no label', 'datum_nw': 'no label', 'dat_mut': 'no label', 'geometry_a': 'no label', 'oppervlakt': 'no label', 'nazcacode': 'no label', 'eigencode1': 'no label', 'eigencode2': 'no label', 'eigencode3': 'no label', 'gemcod_id': 'no label', 'gemeenten': 'no label', 'deep_link': 'no label', 'restriction_urn': 'no label', 'restriction_nm': 'no label', });
lyr_Gebiedsaanduiding_2.set('fieldLabels', {'id': 'no label', 'adres': 'no label', 'zaaknummer': 'no label', });
lyr_Gekozenlozingslocatie_3.set('fieldLabels', {});
lyr_Gekozenlozingslocatie_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});