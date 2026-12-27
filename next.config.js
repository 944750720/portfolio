const nextConfig = {
    eslint: {
        dirs: ['.'],
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'files.catbox.moe',
                port: '',
                pathname: '/sis1yu.jpeg',
            }
        ]
    }
}

module.exports = nextConfig
