<?php
// This file is generated. Do not modify it manually.
return array(
	'hero-banner-block' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/hero-banner-block',
		'version' => '0.1.0',
		'title' => 'Hero Banner Block',
		'category' => 'widgets',
		'icon' => 'smiley',
		'description' => 'Example block scaffolded with Create Block tool.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false
		),
		'attributes' => array(
			'heading' => array(
				'type' => 'string',
				'default' => 'Welcome To Our Company'
			),
			'subHeading' => array(
				'type' => 'string',
				'default' => 'Build Your Future With Us'
			),
			'buttonText' => array(
				'type' => 'string',
				'default' => 'Get Started'
			),
			'buttonUrl' => array(
				'type' => 'string',
				'default' => '#'
			),
			'imageUrl' => array(
				'type' => 'string',
				'default' => ''
			)
		),
		'textdomain' => 'hero-banner-block',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
