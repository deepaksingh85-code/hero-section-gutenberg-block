import { useBlockProps } from '@wordpress/block-editor';

export default function save( { attributes } ) {

	const {
		heading,
		subHeading,
		buttonText,
		buttonUrl,
		imageUrl,
	} = attributes;

	return (

		<div { ...useBlockProps.save() }>

			<section
				className="hero-banner"
				style={{
					backgroundImage: imageUrl
						? `url(${ imageUrl })`
						: 'none',
					backgroundSize: 'cover',
					backgroundPosition: 'center',
					backgroundRepeat: 'no-repeat',
				}}
			>

				<div className="hero-banner-overlay">

					<h1>{ heading }</h1>

					<p>{ subHeading }</p>

					<a
						href={ buttonUrl }
						className="hero-button"
					>
						{ buttonText }
					</a>

				</div>

			</section>

		</div>

	);

}