import 'package:flutter/material.dart';
import 'package:frontend/view/auth/welcome_page.dart';

class Start extends StatefulWidget {
  const Start({super.key});

  @override
  State<Start> createState() => _StartState();
}

class _StartState extends State<Start> {

  @override
  void initState() {
    super.initState();

    Future.delayed(const Duration(seconds: 3), () {
      Navigator.pushReplacement(
        context,
        MaterialPageRoute(builder: (context) => const Welcome()),
      );
    });
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      home: Scaffold(
      body: SizedBox.expand(
        child: Image.asset(
          "assets/forklift.png",
          fit: BoxFit.cover,
        ),
      ),
      ),
    );
  }
}
