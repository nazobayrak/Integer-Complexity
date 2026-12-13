#include<bits/stdc++.h>
using namespace std;
int main(){
    unordered_map<string,string> m;
    string s;
    while(getline(cin,s)){
        auto pos=s.find(' ');
        string n=s.substr(0,pos);auto& row=m[n];
        if(row.empty() || stoi(row)<stoi(s.substr(pos+1)))row=s.substr(pos+1);
    }
    for(auto &[n,s]:m)cout<<n<<" "<<s<<"\n";
}
