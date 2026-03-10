import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import 'package:frontend/view/auth/start_screen.dart';
import 'package:frontend/providers.dart';

void main() {
  runApp(
    MultiProvider(
      providers: AppProviders.providers(),
      child: const MaterialApp(
        debugShowCheckedModeBanner: false,
        home: Start(),
      ),
    ),
  );
}