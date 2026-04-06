var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'สถานที่ท่องเที่ยวในอำเภอสูงเนิน',
                interactive: true,
                title: '<img src="styles/legend/_1.png" /> สถานที่ท่องเที่ยวในอำเภอสูงเนิน'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr__1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr__1];
lyr__1.set('fieldAliases', {'No.': 'No.', 'Tourist attractions in Sung Noen District': 'Tourist attractions in Sung Noen District', 'Latitude': 'Latitude', 'Longtitude': 'Longtitude', });
lyr__1.set('fieldImages', {'No.': 'Range', 'Tourist attractions in Sung Noen District': 'TextEdit', 'Latitude': 'TextEdit', 'Longtitude': 'TextEdit', });
lyr__1.set('fieldLabels', {'No.': 'no label', 'Tourist attractions in Sung Noen District': 'no label', 'Latitude': 'no label', 'Longtitude': 'no label', });
lyr__1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});