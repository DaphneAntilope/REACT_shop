export const PhotoService = {
        getData() {
            return [
                {
                    itemImageSrc: './public/img_produit/img1.png',
                    thumbnailImageSrc: './public/img_produit/img1.png',
                    alt: 'Photo de Monstera deliciosa',
                    title: 'Monstera deliciosa'
                },
                {
                    itemImageSrc: './public/img_produit/img2.png',
                    thumbnailImageSrc: './public/img_produit/img2.png',
                    alt: 'Description for Image 2',
                    title: 'Title 2'
                },
                {
                    itemImageSrc: './public/img_produit/img3.png',
                    thumbnailImageSrc: './public/img_produit/img3.png',
                    alt: 'Description for Image 3',
                    title: 'Title 3'
                },
                {
                    itemImageSrc: './public/img_produit/img4.png',
                    thumbnailImageSrc: './public/img_produit/img4.png',
                    alt: 'Description for Image 4',
                    title: 'Title 4'
                }
            ];
        },

        getImages() {
            return Promise.resolve(this.getData());
        }
    };

    